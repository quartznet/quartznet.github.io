// Douze MiniSearch client runtime: headless search API (DouzeSearch) and drop-in UI (DouzeSearchUI).
(function (global) {
  "use strict";

  const SCRIPT_BASE = (() => {
    const src = typeof document !== "undefined" ? document.currentScript?.src : null;
    if (!src) return null;
    try {
      return new URL("./", src).href;
    } catch {
      return null;
    }
  })();

  const NON_WORD = /[^\p{L}\p{N}]+/u;
  const NON_ASCII = /[^\x00-\x7f]/;
  const HAS_UPPER = /[A-Z]/;
  const COMBINING_MARKS = /[\u0300-\u036f]/g;

  function normalize(text) {
    return NON_ASCII.test(text)
      ? text.normalize("NFD").replace(COMBINING_MARKS, "").toLowerCase()
      : text.toLowerCase();
  }

  function splitCamelCase(token) {
    if (!HAS_UPPER.test(token)) return [token];
    return token
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
      .split(" ");
  }

  function indexTokenize(text) {
    if (!text) return [];
    const tokens = [];
    for (const chunk of text.split(NON_WORD)) {
      if (!chunk) continue;
      const whole = normalize(chunk);
      if (whole) tokens.push(whole);
      if (HAS_UPPER.test(chunk)) {
        const parts = splitCamelCase(chunk);
        if (parts.length > 1) {
          for (const part of parts) {
            const norm = normalize(part);
            if (norm && norm !== whole) tokens.push(norm);
          }
        }
      }
    }
    return tokens;
  }

  function queryTokenize(text) {
    if (!text) return [];
    const tokens = [];
    for (const chunk of text.split(NON_WORD)) {
      if (!chunk) continue;
      if (HAS_UPPER.test(chunk)) {
        const parts = splitCamelCase(chunk);
        if (parts.length > 1) {
          for (const part of parts) {
            const norm = normalize(part);
            if (norm) tokens.push(norm);
          }
          continue;
        }
      }
      const norm = normalize(chunk);
      if (norm) tokens.push(norm);
    }
    return tokens;
  }

  // The name a title or a heading starts with, without what qualifies it: "string.join" and "Methods › Join<T>(string)"
  // are "join".
  function symbolName(text) {
    const leaf = (text || "").split(" › ").pop();
    const match = /^[\p{L}\p{N}_.]+/u.exec(leaf);
    return match ? normalize(match[0].split(".").filter(Boolean).pop() || "") : "";
  }

  // A query without a space may be a symbol, whose parts in camel case are searched one by one: in the pages that
  // document symbols, what has exactly its name comes before what has all of its parts. Prose is left alone.
  function symbolBoost(query) {
    const name = /\s/.test(query) ? "" : symbolName(query);
    if (!name) return undefined;
    return (id, term, doc) => {
      if (!doc || !doc.symbol) return 1;
      if (doc.heading) return symbolName(doc.heading) === name ? 3 : 1;
      return symbolName(doc.title) === name ? 4 : 1;
    };
  }

  function processTerm(term) {
    return term.length > 0 ? term : null;
  }

  function resolveBase(baseOrUrl) {
    if (!baseOrUrl) return SCRIPT_BASE || "/search/";
    if (baseOrUrl.endsWith(".json")) {
      const slash = baseOrUrl.lastIndexOf("/");
      return slash >= 0 ? baseOrUrl.slice(0, slash + 1) : "./";
    }
    return baseOrUrl.endsWith("/") ? baseOrUrl : `${baseOrUrl}/`;
  }

  function resolveIndexUrl(baseOrUrl) {
    if (baseOrUrl && baseOrUrl.endsWith(".json")) return baseOrUrl;
    return `${resolveBase(baseOrUrl)}index.json`;
  }

  const miniSearchLoads = new Map();

  function ensureMiniSearch(base) {
    if (typeof global.MiniSearch === "function") {
      return Promise.resolve(global.MiniSearch);
    }
    const url = `${base}minisearch.js`;
    if (miniSearchLoads.has(url)) return miniSearchLoads.get(url);

    const promise = new Promise((resolve, reject) => {
      if (typeof document === "undefined") {
        reject(new Error("MiniSearch is not loaded in this environment."));
        return;
      }
      const script = document.createElement("script");
      script.src = url;
      script.async = true;
      script.onload = () => {
        if (typeof global.MiniSearch === "function") resolve(global.MiniSearch);
        else reject(new Error(`Loaded ${url} without exposing MiniSearch.`));
      };
      script.onerror = () => reject(new Error(`Failed to load ${url}.`));
      document.head.append(script);
    });

    miniSearchLoads.set(url, promise);
    return promise;
  }

  function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // Maps indices in normalized (accent-stripped, lowercased) text back to original string indices.
  function normalizeWithMap(source) {
    let norm = "";
    const map = [];
    for (let i = 0; i < source.length; i++) {
      const ch = source[i];
      const stripped = ch.normalize("NFD").replace(COMBINING_MARKS, "").toLowerCase();
      for (let j = 0; j < stripped.length; j++) {
        norm += stripped[j];
        map.push(i);
      }
    }
    map.push(source.length);
    return { norm, map };
  }

  function findMatchRanges(source, terms) {
    if (!source || !terms || terms.length === 0) return [];
    const unique = [...new Set(terms.map(normalize).filter((t) => t.length > 0))]
      .sort((a, b) => b.length - a.length);
    if (unique.length === 0) return [];

    const { norm, map } = normalizeWithMap(source);
    const pattern = new RegExp(unique.map(escapeRegex).join("|"), "g");
    const ranges = [];
    let match;
    while ((match = pattern.exec(norm)) !== null) {
      const start = map[match.index];
      const end = map[match.index + match[0].length];
      if (end > start) ranges.push([start, end]);
    }
    return ranges;
  }

  function buildExcerptSegments(doc, terms, maxLength = 160) {
    const candidates = [doc.text, doc.keywords, doc.code].filter((s) => typeof s === "string" && s.length > 0);
    if (candidates.length === 0) return [];

    let source = candidates[0];
    let ranges = findMatchRanges(source, terms);
    if (ranges.length === 0) {
      for (let i = 1; i < candidates.length; i++) {
        const nextRanges = findMatchRanges(candidates[i], terms);
        if (nextRanges.length > 0) {
          source = candidates[i];
          ranges = nextRanges;
          break;
        }
      }
    }

    let winStart = 0;
    let winEnd = Math.min(source.length, maxLength);

    if (source.length > maxLength && ranges.length > 0) {
      const firstMatch = ranges[0][0];
      winStart = Math.max(0, firstMatch - Math.floor(maxLength * 0.3));
      winEnd = Math.min(source.length, winStart + maxLength);
      if (winEnd === source.length) {
        winStart = Math.max(0, source.length - maxLength);
      }
      if (winStart > 0) {
        const space = source.indexOf(" ", winStart);
        if (space >= 0 && space < firstMatch) winStart = space + 1;
      }
      if (winEnd < source.length) {
        const space = source.lastIndexOf(" ", winEnd);
        if (space > winStart + Math.floor(maxLength * 0.5)) winEnd = space;
      }
    } else if (source.length > maxLength) {
      const space = source.lastIndexOf(" ", winEnd);
      if (space > Math.floor(maxLength * 0.5)) winEnd = space;
    }

    const segments = [];
    if (winStart > 0) segments.push({ text: "…", match: false });

    let cursor = winStart;
    for (const [start, end] of ranges) {
      if (end <= winStart) continue;
      if (start >= winEnd) break;
      const clampedStart = Math.max(start, winStart);
      const clampedEnd = Math.min(end, winEnd);
      if (clampedStart > cursor) {
        segments.push({ text: source.slice(cursor, clampedStart), match: false });
      }
      if (clampedEnd > clampedStart) {
        segments.push({ text: source.slice(clampedStart, clampedEnd), match: true });
        cursor = clampedEnd;
      }
    }

    if (cursor < winEnd) {
      segments.push({ text: source.slice(cursor, winEnd), match: false });
    }
    if (winEnd < source.length) segments.push({ text: "…", match: false });

    return segments;
  }

  function createEngine(MiniSearchCtor, payload) {
    const opts = payload.options || {};
    const fields = opts.fields || ["title", "heading", "keywords", "text", "code"];
    const storeFields = opts.storeFields || ["url", "title", "heading", "keywords", "text", "code"];
    const defaultBoost = opts.boost || { title: 6, heading: 4, keywords: 4, text: 1.5, code: 0.3 };
    const defaultFuzzy = opts.fuzzy === undefined ? 0.2 : opts.fuzzy;
    const documents = payload.documents || [];

    const miniSearch = new MiniSearchCtor({
      fields,
      storeFields,
      tokenize: indexTokenize,
      processTerm,
      searchOptions: {
        tokenize: queryTokenize,
        processTerm,
      },
    });

    miniSearch.addAll(documents);

    function runQuery(query, userOpts = {}) {
      const trimmed = (query || "").trim();
      if (!trimmed) return [];

      const fuzzySetting = userOpts.fuzzy !== undefined ? userOpts.fuzzy : defaultFuzzy;
      const fuzzy = typeof fuzzySetting === "number" && fuzzySetting > 0
        ? (term) => (term.length > 3 ? fuzzySetting : false)
        : fuzzySetting;

      const searchOpts = {
        prefix: true,
        fuzzy,
        boost: defaultBoost,
        weights: { fuzzy: 0.45, prefix: 0.75 },
        combineWith: "AND",
        boostDocument: opts.symbols ? symbolBoost(trimmed) : undefined,
        ...userOpts,
      };

      let hits = miniSearch.search(trimmed, searchOpts);
      if (hits.length === 0 && searchOpts.combineWith === "AND" && queryTokenize(trimmed).length > 1) {
        hits = miniSearch.search(trimmed, { ...searchOpts, combineWith: "OR" });
      }
      return hits;
    }

    function searchGrouped(query, userOpts = {}) {
      const maxResults = userOpts.maxResults ?? 12;
      const maxSubResults = userOpts.maxSubResults ?? 3;
      const excerptLength = userOpts.excerptLength ?? 160;
      const hits = runQuery(query, userOpts);
      const queryTerms = queryTokenize(query);

      const groups = new Map();
      for (const hit of hits) {
        const hashIndex = hit.url.indexOf("#");
        const pageUrl = hashIndex >= 0 ? hit.url.slice(0, hashIndex) : hit.url;
        const terms = [...new Set([...(hit.terms || []), ...queryTerms])];

        let group = groups.get(pageUrl);
        if (!group) {
          group = {
            url: pageUrl,
            title: hit.title || pageUrl,
            score: hit.score,
            intro: null,
            sections: [],
            seenUrls: new Set(),
            terms: new Set(),
          };
          groups.set(pageUrl, group);
        }

        if (hit.score > group.score) group.score = hit.score;
        for (const t of terms) group.terms.add(t);

        if (group.seenUrls.has(hit.url)) continue;
        group.seenUrls.add(hit.url);

        if (!hit.heading) {
          group.intro = {
            url: hit.url,
            score: hit.score,
            terms,
            excerpt: buildExcerptSegments(hit, terms, excerptLength),
            raw: hit,
          };
        } else if (group.sections.length < maxSubResults) {
          group.sections.push({
            url: hit.url,
            heading: hit.heading,
            score: hit.score,
            terms,
            excerpt: buildExcerptSegments(hit, terms, excerptLength),
            raw: hit,
          });
        }
      }

      const results = [];
      for (const group of groups.values()) {
        if (results.length >= maxResults) break;
        const primary = group.intro || group.sections[0];
        results.push({
          url: group.url,
          topUrl: primary ? primary.url : group.url,
          title: group.title,
          score: group.score,
          terms: [...group.terms],
          excerpt: group.intro ? group.intro.excerpt : (group.sections.length === 0 ? [] : null),
          topExcerpt: primary ? primary.excerpt : [],
          topHeading: primary && primary !== group.intro ? primary.heading : "",
          subResults: group.sections,
        });
      }
      return results;
    }

    return {
      miniSearch,
      documents,
      options: opts,
      search: searchGrouped,
      searchRaw: runQuery,
      autoSuggest: (query, userOpts) => miniSearch.autoSuggest(query, userOpts),
      excerpt: buildExcerptSegments,
    };
  }

  const engineCache = new Map();

  function load(baseOrUrl, opts = {}) {
    const base = resolveBase(baseOrUrl);
    const indexUrl = resolveIndexUrl(baseOrUrl);
    const cacheKey = `${base}|${indexUrl}`;
    if (!opts.fresh && engineCache.has(cacheKey)) {
      return engineCache.get(cacheKey);
    }

    const promise = Promise.all([
      ensureMiniSearch(base),
      fetch(indexUrl).then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch ${indexUrl} (${res.status}).`);
        return res.json();
      }),
    ]).then(([MiniSearchCtor, payload]) => createEngine(MiniSearchCtor, payload));

    engineCache.set(cacheKey, promise);
    promise.catch(() => engineCache.delete(cacheKey));
    return promise;
  }

  function appendHighlighted(parent, segments) {
    for (const seg of segments) {
      if (seg.match) {
        const mark = document.createElement("mark");
        mark.textContent = seg.text;
        parent.append(mark);
      } else {
        parent.append(document.createTextNode(seg.text));
      }
    }
  }

  function appendHighlightedText(parent, text, terms) {
    if (!text) return;
    const ranges = findMatchRanges(text, terms);
    if (ranges.length === 0) {
      parent.textContent = text;
      return;
    }
    let cursor = 0;
    for (const [start, end] of ranges) {
      if (start > cursor) parent.append(document.createTextNode(text.slice(cursor, start)));
      const mark = document.createElement("mark");
      mark.textContent = text.slice(start, end);
      parent.append(mark);
      cursor = end;
    }
    if (cursor < text.length) parent.append(document.createTextNode(text.slice(cursor)));
  }

  class DouzeSearchUI {
    constructor(options = {}) {
      const target = typeof options.element === "string"
        ? document.querySelector(options.element)
        : options.element;
      if (!target) throw new Error("DouzeSearchUI requires an existing 'element'.");

      this.element = target;
      this.base = resolveBase(options.base || target.dataset.base);
      this.indexUrl = options.indexUrl || resolveIndexUrl(options.base || target.dataset.base);
      this.placeholder = options.placeholder || "Search";
      this.showSubResults = options.showSubResults !== false;
      this.maxResults = options.maxResults ?? 12;
      this.maxSubResults = options.maxSubResults ?? 3;
      this.debounceMs = options.debounce ?? 80;
      this.onSelect = options.onSelect || null;
      this.emptyMessage = options.emptyMessage || "No results for \"{query}\".";
      this.resultsMessage = options.resultsMessage || null;
      this.clearLabel = options.clearLabel || "Clear";
      this.urlPrefix = options.urlPrefix || "";
      this.errorMessage = options.errorMessage || "Search is available once the site is built with its search step.";

      this.engine = null;
      this.activeIndex = -1;
      this.links = [];
      this.timer = null;

      this._renderShell();
      this._bindEvents();
      this._load();
    }

    _renderShell() {
      const root = document.createElement("div");
      root.className = "douze-search";

      const form = document.createElement("div");
      form.className = "douze-search__bar";

      const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      icon.setAttribute("viewBox", "0 0 24 24");
      icon.setAttribute("aria-hidden", "true");
      icon.setAttribute("class", "douze-search__icon");
      icon.innerHTML = '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>';

      const input = document.createElement("input");
      input.type = "search";
      input.className = "douze-search__input";
      input.placeholder = this.placeholder;
      input.setAttribute("aria-label", this.placeholder);
      input.setAttribute("autocomplete", "off");
      input.setAttribute("autocorrect", "off");
      input.setAttribute("autocapitalize", "off");
      input.setAttribute("spellcheck", "false");

      const clear = document.createElement("button");
      clear.type = "button";
      clear.className = "douze-search__clear";
      clear.textContent = this.clearLabel;
      clear.hidden = true;

      form.append(icon, input, clear);

      const status = document.createElement("p");
      status.className = "douze-search__status";
      status.setAttribute("aria-live", "polite");
      status.hidden = true;

      const list = document.createElement("ol");
      list.className = "douze-search__results";

      root.append(form, status, list);
      this.element.replaceChildren(root);

      this.root = root;
      this.input = input;
      this.clearButton = clear;
      this.status = status;
      this.list = list;
    }

    _bindEvents() {
      this.input.addEventListener("input", () => {
        const value = this.input.value;
        this.clearButton.hidden = value.length === 0;
        clearTimeout(this.timer);
        if (!value.trim()) {
          this._clearResults();
          return;
        }
        this.timer = setTimeout(() => this.search(value), this.debounceMs);
      });

      this.clearButton.addEventListener("click", () => {
        this.input.value = "";
        this.clearButton.hidden = true;
        this._clearResults();
        this.input.focus();
      });

      this.input.addEventListener("keydown", (event) => {
        if (this.links.length === 0) return;

        if (event.key === "Enter") {
          const target = this.links[this.activeIndex >= 0 ? this.activeIndex : 0];
          if (!target) return;
          event.preventDefault();
          if (event.metaKey || event.ctrlKey) {
            window.open(target.href, "_blank", "noopener");
          } else {
            this.onSelect?.(target);
            window.location.assign(target.href);
          }
        }
      });

      // The arrows move the focus from the input to the results and back, so that a screen reader reads each result.
      this.root.addEventListener("keydown", (event) => {
        const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
        if (step === 0 || this.links.length === 0 || event.target === this.clearButton) return;
        event.preventDefault();
        const stops = this.links.length + 1;
        const next = (this.links.indexOf(event.target) + 1 + step + stops) % stops;
        (next === 0 ? this.input : this.links[next - 1]).focus();
      });

      this.list.addEventListener("focusin", (event) => {
        const index = this.links.indexOf(event.target);
        if (index >= 0) this._setActive(index);
      });

      this.list.addEventListener("click", (event) => {
        const link = event.target.closest("a");
        if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
          this.onSelect?.(link);
        }
      });
    }

    _load() {
      this.loadPromise = load(this.indexUrl)
        .then((engine) => {
          this.engine = engine;
          if (this.input.value.trim()) {
            this.search(this.input.value);
          }
          return engine;
        })
        .catch(() => {
          this.status.textContent = this.errorMessage;
          this.status.hidden = false;
        });
    }

    _clearResults() {
      this.list.replaceChildren();
      this.links = [];
      this.activeIndex = -1;
      this.status.hidden = true;
      this.status.textContent = "";
    }

    _setActive(index) {
      if (this.activeIndex >= 0 && this.links[this.activeIndex]) {
        this.links[this.activeIndex].classList.remove("is-active");
      }
      this.activeIndex = index;
      const active = this.links[index];
      if (active) {
        active.classList.add("is-active");
        active.scrollIntoView({ block: "nearest" });
      }
    }

    search(query) {
      const trimmed = (query || "").trim();
      if (!trimmed) {
        this._clearResults();
        return;
      }
      if (!this.engine) return;

      const results = this.engine.search(trimmed, {
        maxResults: this.maxResults,
        maxSubResults: this.maxSubResults,
      });

      this.list.replaceChildren();
      this.links = [];
      this.activeIndex = -1;

      if (results.length === 0) {
        this.status.textContent = this.emptyMessage.replace("{query}", () => trimmed);
        this.status.hidden = false;
        return;
      }

      const count = results.length;
      this.status.textContent = this.resultsMessage
        ? this.resultsMessage.replace("{count}", () => count).replace("{query}", () => trimmed)
        : `${count} ${count === 1 ? "result" : "results"} for "${trimmed}"`;
      this.status.hidden = false;

      const fragment = document.createDocumentFragment();

      for (const item of results) {
        const li = document.createElement("li");
        li.className = "douze-search__result";

        const titleLink = document.createElement("a");
        titleLink.className = "douze-search__title";
        titleLink.href = this.urlPrefix + (this.showSubResults ? item.url : item.topUrl);
        appendHighlightedText(titleLink, item.title, item.terms);
        this.links.push(titleLink);
        li.append(titleLink);

        const mainExcerpt = this.showSubResults ? item.excerpt : item.topExcerpt;
        if (!this.showSubResults && item.topHeading) {
          const headingBadge = document.createElement("span");
          headingBadge.className = "douze-search__heading-inline";
          headingBadge.textContent = ` › ${item.topHeading}`;
          titleLink.append(headingBadge);
        }

        if (mainExcerpt && mainExcerpt.length > 0) {
          const p = document.createElement("p");
          p.className = "douze-search__excerpt";
          appendHighlighted(p, mainExcerpt);
          li.append(p);
        }

        if (this.showSubResults && item.subResults.length > 0) {
          const subList = document.createElement("ul");
          subList.className = "douze-search__subresults";

          for (const sub of item.subResults) {
            const subLi = document.createElement("li");
            subLi.className = "douze-search__subresult";

            const subLink = document.createElement("a");
            subLink.className = "douze-search__sublink";
            subLink.href = this.urlPrefix + sub.url;
            appendHighlightedText(subLink, sub.heading, sub.terms);
            this.links.push(subLink);
            subLi.append(subLink);

            if (sub.excerpt && sub.excerpt.length > 0) {
              const subP = document.createElement("p");
              subP.className = "douze-search__excerpt";
              appendHighlighted(subP, sub.excerpt);
              subLi.append(subP);
            }

            subList.append(subLi);
          }

          li.append(subList);
        }

        fragment.append(li);
      }

      this.list.append(fragment);
      if (this.links.length > 0) {
        this._setActive(0);
      }
    }
  }

  const api = {
    load,
    createEngine,
    tokenize: indexTokenize,
    queryTokenize,
    excerpt: buildExcerptSegments,
    UI: DouzeSearchUI,
  };

  global.DouzeSearch = api;
  global.DouzeSearchUI = DouzeSearchUI;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
