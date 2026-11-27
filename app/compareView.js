// Cross-store comparison rendering for Bargain Beacon: the same product
// listed at two or more stores, side by side, with the cheapest marked.

import { discountPercent, formatPrice } from "./deals.js";

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function renderComparisons(section, groups) {
  section.textContent = "";
  if (groups.length === 0) return;
  section.appendChild(el("h2", null, "Same product, two stores"));
  section.appendChild(el("p", "lede", "Three products we found at more than one store. The cheapest price is marked — check the other store first only if it is cheaper."));

  const grid = el("div", "compare-grid");
  for (const group of groups) {
    const card = el("div", "compare-card");
    card.appendChild(el("h3", null, group[0].name));
    const cheapest = Math.min(...group.map((deal) => deal.sale));
    for (const deal of [...group].sort((a, b) => a.sale - b.sale)) {
      const row = el("div", "compare-row");
      const storeCell = el("span");
      storeCell.appendChild(el("span", "store-name", deal.store));
      if (deal.sale === cheapest) storeCell.appendChild(el("span", "winner", " — cheapest"));
      row.appendChild(storeCell);
      const priceCell = el("span");
      priceCell.appendChild(el("span", "price", formatPrice(deal.sale)));
      priceCell.appendChild(el("span", "was", formatPrice(deal.usual)));
      row.appendChild(priceCell);
      card.appendChild(row);
      const off = el("p", "deal-meta", discountPercent(deal) + "% off · ");
      const link = el("a", null, "View at " + deal.store);
      link.href = deal.link;
      link.target = "_blank";
      link.rel = "noopener";
      off.appendChild(link);
      card.appendChild(off);
    }
    grid.appendChild(card);
  }
  section.appendChild(grid);
}
