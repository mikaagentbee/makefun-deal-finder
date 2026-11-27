// Bargain Beacon boot code.
// One job: wire the page together — fill the filter controls from the
// deal data, re-render on every filter change, and route #/deal/<id> to
// the single-deal page.

import { deals, CATEGORIES, STORES, CHECKED_AT } from "./deals.js";
import { defaultState, applyFilters } from "./filters.js";
import { statsBarHTML, gridHTML, detailHTML, notFoundHTML } from "./render.js";
import { checkedLabel } from "./verdict.js";

const state = defaultState();
const app = document.getElementById("app");
const countLine = document.getElementById("count-line");

function fillSelect(select, options, allLabel) {
  select.innerHTML =
    `<option value="All">${allLabel}</option>` +
    options.map((o) => `<option value="${o}">${o}</option>`).join("");
}

function fillChips() {
  const bar = document.getElementById("category-chips");
  const chips = ["All", ...CATEGORIES].map(
    (c) =>
      `<button type="button" class="chip${c === state.category ? " on" : ""}" data-cat="${c}">${c}</button>`,
  );
  bar.innerHTML = chips.join("");
  bar.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.cat;
      document.getElementById("category").value = state.category;
      render();
    });
  });
}

function renderList() {
  const shown = applyFilters(deals, state);
  countLine.textContent =
    `Showing ${shown.length} of ${deals.length} deals · sorted by ${document.getElementById("sort").selectedOptions[0].textContent.toLowerCase()} · prices checked ${checkedLabel(CHECKED_AT)}`;
  app.innerHTML = gridHTML(shown);
  document.querySelectorAll("#category-chips .chip").forEach((btn) => {
    btn.classList.toggle("on", btn.dataset.cat === state.category);
  });
}

function render() {
  const hash = location.hash || "#/";
  if (hash.startsWith("#/deal/")) {
    const id = decodeURIComponent(hash.slice("#/deal/".length));
    const deal = deals.find((d) => d.id === id);
    countLine.textContent = "Deal detail · prices checked " + checkedLabel(CHECKED_AT);
    app.innerHTML = deal ? detailHTML(deal) : notFoundHTML(id);
    window.scrollTo(0, 0);
    return;
  }
  renderList();
}

function applyUrlParams() {
  // Shareable filtered links: ?q=airpods&cat=Audio&store=Amazon&min=40&verdict=new-low&sort=saving
  const params = new URLSearchParams(location.search);
  const q = params.get("q");
  if (q) {
    state.query = q;
    document.getElementById("search").value = q;
  }
  const cat = params.get("cat");
  if (cat && (cat === "All" || CATEGORIES.includes(cat))) {
    state.category = cat;
    document.getElementById("category").value = cat;
  }
  const store = params.get("store");
  if (store && (store === "All" || STORES.includes(store))) {
    state.store = store;
    document.getElementById("store").value = store;
  }
  const min = Number(params.get("min"));
  if ([0, 25, 40, 50].includes(min)) {
    state.minDiscount = min;
    document.getElementById("discount").value = String(min);
  }
  const verdict = params.get("verdict");
  if (["All", "new-low", "strong-plus"].includes(verdict)) {
    state.verdict = verdict;
    document.getElementById("verdict").value = verdict;
  }
  const sort = params.get("sort");
  if (["discount", "saving", "low", "high"].includes(sort)) {
    state.sort = sort;
    document.getElementById("sort").value = sort;
  }
}

function boot() {
  document.getElementById("stats").innerHTML = statsBarHTML(deals, STORES, CATEGORIES);
  fillSelect(document.getElementById("category"), CATEGORIES, "All categories");
  fillSelect(document.getElementById("store"), STORES, "All stores");
  fillChips();
  applyUrlParams();

  document.getElementById("search").addEventListener("input", (e) => {
    state.query = e.target.value;
    renderList();
  });
  document.getElementById("category").addEventListener("change", (e) => {
    state.category = e.target.value;
    render();
  });
  document.getElementById("store").addEventListener("change", (e) => {
    state.store = e.target.value;
    renderList();
  });
  document.getElementById("discount").addEventListener("change", (e) => {
    state.minDiscount = Number(e.target.value);
    renderList();
  });
  document.getElementById("verdict").addEventListener("change", (e) => {
    state.verdict = e.target.value;
    renderList();
  });
  document.getElementById("sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderList();
  });
  document.getElementById("clear").addEventListener("click", () => {
    Object.assign(state, defaultState());
    document.getElementById("search").value = "";
    document.getElementById("category").value = "All";
    document.getElementById("store").value = "All";
    document.getElementById("discount").value = "0";
    document.getElementById("verdict").value = "All";
    document.getElementById("sort").value = "discount";
    render();
  });

  window.addEventListener("hashchange", render);
  render();
}

boot();
