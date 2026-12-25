// The scripts of the documentation theme: colors, menu, outline, copy buttons and search. Pages work without them.
(() => {
const root = document.documentElement;
const $ = (selector, from = document) => from.querySelector(selector);
const $$ = (selector, from = document) => [...from.querySelectorAll(selector)];

// Light and dark. The page follows the system until the button chooses the other one; choosing the system's again goes
// back to following it. A script in the head applies the choice before the page is painted.
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const themeButton = $(".theme-button");
const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches);
const showTheme = () => themeButton?.setAttribute("aria-pressed", String(isDark()));

themeButton?.addEventListener("click", () => {
  const theme = isDark() ? "light" : "dark";
  const isSystem = (theme === "dark") === systemDark.matches;
  if (isSystem) delete root.dataset.theme;
  else root.dataset.theme = theme;
  try {
    if (isSystem) localStorage.removeItem("douze-theme");
    else localStorage.setItem("douze-theme", theme);
  } catch {}
  showTheme();
});
systemDark.addEventListener("change", showTheme);
addEventListener("storage", (event) => {
  if (event.key !== "douze-theme") return;
  if (event.newValue) root.dataset.theme = event.newValue;
  else delete root.dataset.theme;
  showTheme();
});
showTheme();

// The menu of small screens: the page behind it cannot be reached while it is open.
const menu = document.getElementById("theme:menu");
const menuButton = $(".menu-button");

function openMenu(open) {
  root.classList.toggle("menu-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  for (const element of $$("main, .outline, .footer, .skip-link")) element.inert = open;
}
menuButton?.addEventListener("click", () => {
  const open = !root.classList.contains("menu-open");
  openMenu(open);
  if (open) ($("[aria-current=page]", menu) ?? $("a, summary", menu))?.focus();
});
document.addEventListener("click", (event) => {
  if (root.classList.contains("menu-open") && !event.target.closest(".sidebar, .header")) openMenu(false);
});
menu?.addEventListener("click", (event) => {
  if (event.target.closest("a")) openMenu(false);
});
matchMedia("(min-width: 60rem)").addEventListener("change", (event) => event.matches && menu && openMenu(false));

// The menus of the header, such as the languages, close with a click elsewhere or Escape.
const openedMenus = () => $$(".header details[open]");
document.addEventListener("click", (event) => {
  for (const opened of openedMenus()) if (!opened.contains(event.target)) opened.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const [opened] = openedMenus();
  if (opened) {
    opened.open = false;
    $("summary", opened).focus();
  } else if (root.classList.contains("menu-open")) {
    openMenu(false);
    menuButton.focus();
  }
});

// The outline: the section being read is the last one that starts above a line of the window. The line is under the
// header, and goes down to the bottom of the window over the last screen of the page, so that short last sections get
// their turn. After a jump, the target is the section until the page scrolls.
const outlineLinks = $$(".outline a, .outline-menu a");
const sections = [...new Set(outlineLinks.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))))].filter(Boolean);
let jump = null;

function showSection() {
  if (jump && Math.abs(scrollY - jump.y) > 4) jump = null;
  let current = jump?.section;
  if (!current) {
    const top = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) + 8;
    const range = root.scrollHeight - innerHeight;
    const end = Math.min(range, innerHeight);
    const line = top + (end > 4 ? (innerHeight - top) * Math.max(0, 1 - (range - scrollY) / end) : 0);
    // A heading that is not displayed, in a closed tab for instance, has no place in the page.
    current = sections.findLast((section) => section.getClientRects().length > 0 && section.getBoundingClientRect().top <= line);
  }
  for (const a of outlineLinks) {
    if (current && decodeURIComponent(a.hash.slice(1)) === current.id) {
      if (a.getAttribute("aria-current")) continue;
      a.setAttribute("aria-current", "true");
      const outline = a.closest(".outline");
      if (outline && outline.scrollHeight > outline.clientHeight) outline.scrollTop = a.offsetTop - outline.clientHeight / 2;
    } else a.removeAttribute("aria-current");
  }
}
function jumped() {
  const section = sections.find((s) => s.id === decodeURIComponent(location.hash.slice(1)));
  // The browser scrolls before the next frame.
  requestAnimationFrame(() => {
    jump = section ? { section, y: scrollY } : null;
    showSection();
  });
}
if (sections.length) {
  let waiting = false;
  const later = () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      waiting = false;
      showSection();
    });
  };
  addEventListener("scroll", later, { passive: true });
  addEventListener("resize", later);
  addEventListener("hashchange", jumped);
  addEventListener("load", () => location.hash && jumped());
  for (const a of outlineLinks) {
    a.addEventListener("click", () => {
      a.closest("details")?.removeAttribute("open");
      if (a.hash === location.hash) jumped();
    });
  }
  showSection();
}

// Code: the copy buttons of the highlight step, and blocks and tables that scroll, which the keyboard can reach.
for (const button of $$(".code-copy")) {
  let timer;
  button.textContent = button.title = root.dataset.copy;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.code);
      button.textContent = root.dataset.copied;
      clearTimeout(timer);
      timer = setTimeout(() => (button.textContent = root.dataset.copy), 1600);
    } catch {}
  });
}
function reachScrollers() {
  for (const element of $$(".prose pre, .prose table")) {
    if (element.scrollWidth > element.clientWidth) element.tabIndex = 0;
    else element.removeAttribute("tabindex");
  }
}
addEventListener("resize", reachScrollers);
reachScrollers();

// For screen readers: notes are notes, not one more landmark each, and the box of a task has the name of the task.
for (const aside of $$(".prose .aside")) aside.setAttribute("role", "note");
for (const box of $$(".task-list-item > input")) box.setAttribute("aria-label", box.parentElement.textContent.trim());

// Search: the files of the minisearch step, loaded when the dialog opens for the first time.
const dialog = $("dialog.search");
const searchBox = $("[data-base]", dialog ?? document);
const labels = searchBox?.dataset;
let search;

function loadSearch() {
  const base = labels.base;
  const style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = `${base}search.css`;
  const script = document.createElement("script");
  script.src = `${base}search.js`;
  script.onload = () => {
    search = new DouzeSearchUI({
      element: searchBox,
      base,
      urlPrefix: base.slice(0, base.lastIndexOf("/search/")),
      placeholder: labels.label,
      clearLabel: labels.clear,
      resultsMessage: labels.results,
      emptyMessage: labels.empty,
      errorMessage: labels.error,
      onSelect: () => dialog.close(),
    });
    search.input.focus();
  };
  script.onerror = () => {
    script.remove();
    style.remove();
    search = undefined;
    searchBox.textContent = labels.error;
  };
  document.head.append(style, script);
}
function openSearch() {
  if (dialog.open) return;
  if (menu) openMenu(false);
  dialog.showModal();
  if (search === undefined) {
    search = null;
    loadSearch();
  } else search?.input.select();
}
if (dialog) {
  if (/Mac|iPhone|iPad/.test(navigator.platform)) for (const kbd of $$("[data-search-open] kbd")) kbd.textContent = "⌘ K";
  for (const button of $$("[data-search-open]")) button.addEventListener("click", openSearch);
  dialog.addEventListener("click", (event) => event.target === dialog && dialog.close());
  document.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      openSearch();
    }
  });
}
})();
