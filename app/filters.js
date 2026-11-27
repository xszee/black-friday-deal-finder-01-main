// Search, filter and sort logic for Bargain Beacon.
// Pure functions over the deal list: no DOM here, so the rules are easy to test
// and the views stay thin.

import { DEALS, discountPercent, dollarsSaved, dealScore } from "./deals.js";

export const DISCOUNT_BANDS = [
  { id: "any", label: "Any discount", min: 0 },
  { id: "25", label: "25% off or more", min: 25 },
  { id: "40", label: "40% off or more", min: 40 },
  { id: "50", label: "50% off or more", min: 50 },
];

export function defaultFilters() {
  return { query: "", category: "All", store: "All", discount: "any", sort: "discount" };
}

export function filterDeals(filters) {
  const query = filters.query.trim().toLowerCase();
  return DEALS.filter((deal) => {
    if (filters.category !== "All" && deal.category !== filters.category) return false;
    if (filters.store !== "All" && deal.store !== filters.store) return false;
    if (discountPercent(deal) < bandMin(filters.discount)) return false;
    if (query) {
      const haystack = [deal.name, deal.store, deal.category, deal.signal].join(" ").toLowerCase();
      if (!query.split(/\s+/).every((word) => haystack.includes(word))) return false;
    }
    return true;
  });
}

export function bandMin(bandId) {
  const band = DISCOUNT_BANDS.find((entry) => entry.id === bandId);
  return band ? band.min : 0;
}

export function sortDeals(deals, sort) {
  const sorted = [...deals];
  if (sort === "discount") {
    sorted.sort((a, b) => dealScore(b) - dealScore(a) || discountPercent(b) - discountPercent(a));
  } else if (sort === "saving") {
    sorted.sort((a, b) => dollarsSaved(b) - dollarsSaved(a));
  } else if (sort === "price-low") {
    sorted.sort((a, b) => a.sale - b.sale);
  } else if (sort === "price-high") {
    sorted.sort((a, b) => b.sale - a.sale);
  }
  return sorted;
}

// Read the current filters from a hash like "#/?q=headphones&cat=Audio&min=50".
export function filtersFromHash(hash) {
  const filters = defaultFilters();
  const queryPart = hash.replace(/^#\/\?/, "");
  if (!queryPart || hash.startsWith("#/deal/")) return filters;
  for (const pair of queryPart.split("&")) {
    const [key, raw] = pair.split("=");
    if (!raw) continue;
    const value = decodeURIComponent(raw.replace(/\+/g, " "));
    if (key === "q") filters.query = value;
    if (key === "cat") filters.category = value;
    if (key === "store") filters.store = value;
    if (key === "min") filters.discount = value;
    if (key === "sort") filters.sort = value;
  }
  return filters;
}

// Write the current filters back into the hash so a view can be linked to.
export function hashFromFilters(filters) {
  const parts = [];
  if (filters.query) parts.push("q=" + encodeURIComponent(filters.query));
  if (filters.category !== "All") parts.push("cat=" + encodeURIComponent(filters.category));
  if (filters.store !== "All") parts.push("store=" + encodeURIComponent(filters.store));
  if (filters.discount !== "any") parts.push("min=" + encodeURIComponent(filters.discount));
  if (filters.sort !== "discount") parts.push("sort=" + encodeURIComponent(filters.sort));
  return "#/" + (parts.length ? "?" + parts.join("&") : "");
}
