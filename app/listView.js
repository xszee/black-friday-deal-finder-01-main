// List rendering for Bargain Beacon: the deal cards on the home page.
// Every value shown comes from the deal data and is written with textContent
// or an escaped attribute, never with raw HTML from the data.

import { CHECKED_AT, discountPercent, dollarsSaved, formatPrice, sourceOf } from "./deals.js";

const SIGNAL_CLASS = {
  "New low": "signal-new",
  "Strong price": "signal-strong",
  "Routine sale": "signal-routine",
};

export function signalClass(signal) {
  return SIGNAL_CLASS[signal] || "signal-routine";
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function dealCard(deal) {
  const card = el("article", "deal-card");

  const top = el("div", "deal-top");
  top.appendChild(el("span", "deal-store", deal.store));
  top.appendChild(el("span", "deal-cat", deal.category));
  card.appendChild(top);

  const name = el("h3", "deal-name");
  const nameLink = el("a", null, deal.name);
  nameLink.href = "#/deal/" + deal.id;
  name.appendChild(nameLink);
  card.appendChild(name);

  const prices = el("div", "deal-prices");
  prices.appendChild(el("span", "deal-sale", formatPrice(deal.sale)));
  prices.appendChild(el("span", "deal-usual", formatPrice(deal.usual)));
  prices.appendChild(el("span", "deal-off", "-" + discountPercent(deal) + "%"));
  card.appendChild(prices);

  card.appendChild(el("p", "deal-save", "You save " + formatPrice(dollarsSaved(deal))));
  card.appendChild(el("span", "deal-signal " + signalClass(deal.signal), deal.signal));
  card.appendChild(el("p", "deal-meta", "Checked " + CHECKED_AT + " · Source: " + sourceOf(deal).name));

  const actions = el("div", "deal-actions");
  const storeLink = el("a", "btn btn-primary", "View at " + deal.store);
  storeLink.href = deal.link;
  storeLink.target = "_blank";
  storeLink.rel = "noopener";
  const detailLink = el("a", "btn btn-ghost", "Details");
  detailLink.href = "#/deal/" + deal.id;
  actions.appendChild(storeLink);
  actions.appendChild(detailLink);
  card.appendChild(actions);

  return card;
}

export function renderDealList(container, deals) {
  container.textContent = "";
  if (deals.length === 0) {
    const empty = el("p", "empty", "No deals match that search. Try a different word, or clear a filter.");
    empty.style.gridColumn = "1 / -1";
    container.appendChild(empty);
    return;
  }
  for (const deal of deals) container.appendChild(dealCard(deal));
}

export function renderResultLine(line, shown, total, filters) {
  if (shown === total) {
    line.textContent = "Showing all " + total + " deals, best first.";
    return;
  }
  const bits = [];
  if (filters.query) bits.push('matching "' + filters.query + '"');
  if (filters.category !== "All") bits.push("in " + filters.category);
  if (filters.store !== "All") bits.push("at " + filters.store);
  if (filters.discount !== "any") bits.push(filters.discount + "% off or more");
  line.textContent = "Showing " + shown + " of " + total + " deals" + (bits.length ? " " + bits.join(", ") : "") + ".";
}
