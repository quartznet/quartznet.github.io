// The tabs of Douze's Markdown (::::tabs). The page holds every panel with its label; this script, loaded right before
// the first group, turns each group into a tab list as soon as the browser has parsed it, before it is painted.
(() => {
  const root = document.documentElement;
  if (root.classList.contains("has-douze-tabs")) return; // loaded by another part of the page
  root.classList.add("has-douze-tabs");

  const groups = new WeakMap(); // group element -> { name, labels, tabs, panels }
  const all = () => [...document.querySelectorAll(".douze-tabs[data-ready]")].flatMap((x) => groups.get(x) ?? []);
  let count = 0;

  // The labels chosen in the groups of a name, the last one first: a group shows the first one it has.
  const recall = (name) => {
    try {
      const labels = JSON.parse(localStorage.getItem(`douze-tabs:${name}`));
      return Array.isArray(labels) ? labels : [];
    } catch {
      return [];
    }
  };
  const remember = (name, label) => {
    const labels = [label, ...recall(name).filter((x) => x !== label)].slice(0, 20);
    try { localStorage.setItem(`douze-tabs:${name}`, JSON.stringify(labels)); } catch {}
  };
  const remembered = ({ name, labels }) => labels.indexOf(recall(name).find((x) => labels.includes(x)));

  const show = ({ tabs, panels }, index) => {
    if (index < 0) return;
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", i === index);
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
  };

  // Opens the hidden panels around an element; returns whether there was one.
  const open = (element) => {
    let opened = false;
    for (let panel = element?.closest(".douze-tabs__panel"); panel; panel = panel.parentElement.closest(".douze-tabs__panel")) {
      if (!panel.hidden) continue;
      const group = groups.get(panel.parentElement);
      show(group, group.panels.indexOf(panel));
      opened = true;
    }
    return opened;
  };

  const target = (hash) => {
    try { return document.getElementById(decodeURIComponent(hash.slice(1))); } catch { return null; }
  };

  const choose = (group, index) => {
    const tab = group.tabs[index];
    const top = tab.getBoundingClientRect().top;
    for (const other of all()) {
      if (other.name === group.name) show(other, other.labels.indexOf(group.labels[index]));
    }
    open(tab); // a group around this one may have the same label
    scrollBy({ top: tab.getBoundingClientRect().top - top, behavior: "instant" });
    remember(group.name, group.labels[index]);
  };

  const enhance = (element) => {
    const panels = [...element.children].filter((x) => x.matches(".douze-tabs__panel"));
    const labels = panels.map((x) => x.firstElementChild.textContent);
    const name = element.dataset.group ?? "";
    const list = document.createElement("div");
    list.className = "douze-tabs__list";
    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", name || labels.join(", "));
    const tabs = panels.map((panel, i) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "douze-tabs__tab";
      tab.id = `douze-tab-${++count}`;
      tab.textContent = labels[i];
      tab.setAttribute("role", "tab");
      panel.id ||= `douze-tabpanel-${count}`;
      panel.tabIndex = 0;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      tab.setAttribute("aria-controls", panel.id);
      return tab;
    });
    list.append(...tabs);
    list.addEventListener("click", (event) => {
      const index = tabs.indexOf(event.target);
      if (index >= 0) choose(group, index);
    });
    list.addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const next = getComputedStyle(list).direction === "rtl" ? -1 : 1;
      const index = tabs.indexOf(event.target);
      const to = { ArrowRight: index + next, ArrowLeft: index - next, Home: 0, End: -1 }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      const tab = tabs.at(to % tabs.length);
      choose(group, tabs.indexOf(tab));
      tab.focus();
    });
    const group = { name, labels, tabs, panels };
    groups.set(element, group);
    show(group, Math.max(0, remembered(group)));
    element.prepend(list);
    element.dataset.ready = "";
  };

  const parsed = (node) => node && (node.nextSibling || parsed(node.parentNode));
  const update = () => {
    let found = false;
    for (const element of document.querySelectorAll(".douze-tabs:not([data-ready])")) {
      if (document.readyState !== "loading" || parsed(element)) {
        enhance(element);
        found = true;
      }
    }
    if (found) open(target(location.hash)); // the browser scrolls to it when the page is loaded
  };

  // It goes on after the load: a script may add groups to the page.
  new MutationObserver(update).observe(root, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", update);
  update(); // the script may come after the groups

  // A link to an anchor in a hidden panel: open it before the browser scrolls. The address bar only has hashchange.
  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href*='#']");
    if (link && link.href.split("#")[0] === location.href.split("#")[0]) open(target(link.hash));
  });
  addEventListener("hashchange", () => {
    const element = target(location.hash);
    if (open(element)) element.scrollIntoView();
  });
  // Back to a page that the browser kept: the choice may have changed on another page.
  addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    for (const group of all()) show(group, remembered(group));
    open(target(location.hash));
  });
})();
