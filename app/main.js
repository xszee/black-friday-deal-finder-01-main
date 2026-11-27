// Bargain Beacon boot: wires the controls to the deal list, routes between
// the home list, the compare page and each deal's detail page, and keeps the
// current search and filters in the URL hash so any view can be linked to.

import { CATEGORIES, DEALS, STORES, comparisonGroups, discountPercent } from "./deals.js";
import { DISCOUNT_BANDS, filterDeals, filtersFromHash, hashFromFilters, sortDeals } from "./filters.js";
import { renderComparisons } from "./compareView.js";
import { renderDealDetail, renderNotFound } from "./detailView.js";
import { renderDealList, renderResultLine } from "./listView.js";

const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");
const resultLine = document.getElementById("result-line");
const dealList = document.getElementById("deal-list");
const compareSection = document.getElementById("compare-section");
const detailSection = document.getElementById("detail");
const aboutSection = document.getElementById("about");
const heroCount = document.getElementById("hero-count");
const heroBest = document.getElementById("hero-best");

let filters = filtersFromHash(location.hash);
let syncingHash = false;

function buildChips(container, values, current, onPick) {
  container.textContent = "";
  const row = document.createElement("div");
  row.className = "chip-row";
  for (const value of values) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = value;
    chip.setAttribute("aria-pressed", String(value === current));
    chip.addEventListener("click", () => onPick(value));
    row.appendChild(chip);
  }
  container.appendChild(row);
}

function refreshChips() {
  buildChips(
    document.getElementById("filter-category"),
    ["All", ...CATEGORIES],
    filters.category,
    (value) => { filters.category = value; applyFilters(); },
  );
  buildChips(
    document.getElementById("filter-store"),
    ["All", ...STORES],
    filters.store,
    (value) => { filters.store = value; applyFilters(); },
  );
  buildChips(
    document.getElementById("filter-discount"),
    DISCOUNT_BANDS.map((band) => band.id === "any" ? "Any discount" : band.label),
    filters.discount === "any" ? "Any discount" : DISCOUNT_BANDS.find((band) => band.id === filters.discount).label,
    (label) => {
      const band = DISCOUNT_BANDS.find((entry) => entry.label === label) || DISCOUNT_BANDS[0];
      filters.discount = band.id;
      applyFilters();
    },
  );
}

function applyFilters() {
  const matched = sortDeals(filterDeals(filters), filters.sort);
  renderDealList(dealList, matched);
  renderResultLine(resultLine, matched.length, DEALS.length, filters);
  refreshChips();
  if (!syncingHash) {
    syncingHash = true;
    history.replaceState(null, "", hashFromFilters(filters));
    syncingHash = false;
  }
}

function showHome() {
  detailSection.hidden = true;
  aboutSection.hidden = true;
  dealList.hidden = false;
  compareSection.hidden = false;
  document.querySelector(".controls").hidden = false;
  document.querySelector(".hero").hidden = false;
  resultLine.hidden = false;
  setActiveNav("home");
  applyFilters();
}

function showCompare() {
  detailSection.hidden = true;
  aboutSection.hidden = true;
  dealList.hidden = true;
  compareSection.hidden = false;
  document.querySelector(".controls").hidden = true;
  document.querySelector(".hero").hidden = false;
  resultLine.hidden = true;
  renderComparisons(compareSection, comparisonGroups());
  setActiveNav("compare");
}

function showAbout() {
  detailSection.hidden = true;
  aboutSection.hidden = false;
  dealList.hidden = true;
  compareSection.hidden = true;
  document.querySelector(".controls").hidden = true;
  document.querySelector(".hero").hidden = false;
  resultLine.hidden = true;
  setActiveNav("about");
}

function showDeal(id) {
  const deal = DEALS.find((entry) => entry.id === id);
  dealList.hidden = true;
  compareSection.hidden = true;
  aboutSection.hidden = true;
  document.querySelector(".controls").hidden = true;
  document.querySelector(".hero").hidden = true;
  resultLine.hidden = true;
  setActiveNav("home");
  if (deal) renderDealDetail(detailSection, deal);
  else renderNotFound(detailSection, id);
  window.scrollTo(0, 0);
}

function setActiveNav(name) {
  for (const link of document.querySelectorAll("[data-nav]")) {
    link.classList.toggle("active", link.dataset.nav === name);
  }
}

function route() {
  const hash = location.hash;
  if (hash.startsWith("#/deal/")) {
    showDeal(decodeURIComponent(hash.slice("#/deal/".length)));
  } else if (hash === "#/compare") {
    showCompare();
  } else if (hash === "#/about") {
    showAbout();
  } else {
    filters = filtersFromHash(hash);
    searchInput.value = filters.query;
    sortSelect.value = filters.sort;
    showHome();
  }
}

searchInput.addEventListener("input", () => {
  filters.query = searchInput.value;
  applyFilters();
});
sortSelect.addEventListener("change", () => {
  filters.sort = sortSelect.value;
  applyFilters();
});

window.addEventListener("hashchange", route);

// Hero facts come from the data, so they can never drift from it.
const best = Math.max(...DEALS.map((deal) => discountPercent(deal)));
heroCount.textContent = DEALS.length + " deals · " + STORES.length + " stores";
heroBest.textContent = "Best cut: " + best + "% off";

renderComparisons(compareSection, comparisonGroups());
route();
