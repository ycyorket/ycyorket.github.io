const $ = (selector) => document.querySelector(selector);
const all = (selector) => Array.from(document.querySelectorAll(selector));
const globe = $("#atlas");
const dialog = $("dialog");
const views = all("[data-view]");
const cities = all(".city");
const initialTitle = document.title;
const homeMap = globe.parentElement;

function route() {
  const hash = location.hash.slice(1);
  const city = cities.find((city) => city.id === hash);
  const current = city ? "travel" : views.find((x) => x.dataset.view === hash)?.dataset.view || "index";
  if (dialog.open) dialog.close();
  views.forEach((view) => (view.hidden = view.dataset.view !== current));
  const slot = current === "travel" ? $("#map-slot") : homeMap;
  if (globe.parentElement !== slot) slot.append(globe);
  for (const a of all("nav a")) {
    const active = a.hash === "#" + current;
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  const active = views.find((x) => !x.hidden);
  document.title =
    current === "index" ? initialTitle : active.querySelector("h2").textContent + " · Yousen";
  if (city) city.scrollIntoView({ block: "center" });
  else scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();
function setTheme(dark) {
  document.documentElement.classList.toggle("dark", dark);
  $("#theme").setAttribute("aria-pressed", String(dark));
}
try {
  setTheme(localStorage.yousen === "1");
} catch {}
$("#theme").onclick = () => {
  const dark = !document.documentElement.classList.contains("dark");
  setTheme(dark);
  try {
    localStorage.yousen = dark ? "1" : "0";
  } catch {}
};
const results = [
  ...views
    .slice(1)
    .map((view) => [
      view.querySelector("h2").textContent,
      "#" + view.dataset.view,
      "站内",
      view.querySelector("p").textContent,
    ]),
  ...cities.map((city) => [
    city.querySelector("h3").textContent,
    "#" + city.id,
    "旅行",
    city.textContent,
  ]),
  ...all(".directory a").map((a) => [
    a.textContent,
    a.getAttribute("href"),
    a.closest("section").querySelector("h2").textContent,
    "",
  ]),
  ...all('[data-feed="all"] a').map((a) => [
    a.textContent,
    a.getAttribute("href"),
    "文章",
    a.dataset.summary || "",
  ]),
];
function search() {
  const q = $("input").value.trim().toLowerCase();
  const hits = $("#hits");
  hits.replaceChildren();
  for (const [name, href, label, desc] of results) {
    if (![name, label, desc].join(" ").toLowerCase().includes(q)) continue;
    const link = document.createElement("a"),
      category = document.createElement("small");
    category.textContent = label;
    link.href = href;
    link.append(category, name);
    link.onclick = () => dialog.close();
    hits.append(link);
  }
  if (!hits.children.length) hits.textContent = "没有找到相关内容";
}
$("#search").onclick = () => {
  $("input").value = "";
  search();
  dialog.showModal();
  $("input").focus();
};
$("input").oninput = search;
$(".close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
