// Detail rendering for Bargain Beacon: the full page for one deal,
// reached at #/deal/<id>. Shows the complete evidence for the deal.

import { CHECKED_AT, discountPercent, dollarsSaved, formatPrice, sourceOf } from "./deals.js";
import { signalClass } from "./listView.js";

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function renderDealDetail(container, deal) {
  container.textContent = "";
  container.hidden = false;

  const back = el("a", "back", "← Back to all deals");
  back.href = "#/";
  container.appendChild(back);

  const top = el("div", "deal-top");
  top.appendChild(el("span", "deal-store", deal.store));
  top.appendChild(el("span", "deal-cat", deal.category));
  container.appendChild(top);

  container.appendChild(el("h2", null, deal.name));

  const prices = el("div", "deal-prices");
  prices.appendChild(el("span", "deal-sale", formatPrice(deal.sale)));
  prices.appendChild(el("span", "deal-usual", "Usually " + formatPrice(deal.usual)));
  prices.appendChild(el("span", "deal-off", "-" + discountPercent(deal) + "%"));
  container.appendChild(prices);
  container.appendChild(el("p", "deal-save", "You save " + formatPrice(dollarsSaved(deal)) + " (" + discountPercent(deal) + "% off the usual price)."));
  container.appendChild(el("span", "deal-signal " + signalClass(deal.signal), "Verdict: " + deal.signal));

  const facts = el("dl");
  const rows = [
    ["Store", deal.store],
    ["Category", deal.category],
    ["Sale price", formatPrice(deal.sale)],
    ["Usual price", formatPrice(deal.usual)],
    ["Discount", discountPercent(deal) + "% — " + formatPrice(dollarsSaved(deal)) + " saved"],
    ["Checked", CHECKED_AT],
    ["What you need", deal.note],
  ];
  for (const [term, value] of rows) {
    facts.appendChild(el("dt", null, term));
    facts.appendChild(el("dd", null, value));
  }
  const sourceTerm = el("dt", null, "Source");
  const sourceDef = el("dd");
  const sourceLink = el("a", null, sourceOf(deal).name);
  sourceLink.href = sourceOf(deal).url;
  sourceLink.target = "_blank";
  sourceLink.rel = "noopener";
  sourceDef.appendChild(sourceLink);
  facts.appendChild(sourceTerm);
  facts.appendChild(sourceDef);
  container.appendChild(facts);

  const evidence = el("p", "evidence");
  evidence.textContent = "Why this verdict: " + deal.evidence;
  container.appendChild(evidence);

  const actions = el("div", "deal-actions");
  const storeLink = el("a", "btn btn-primary", "View at " + deal.store + " — " + formatPrice(deal.sale));
  storeLink.href = deal.link;
  storeLink.target = "_blank";
  storeLink.rel = "noopener";
  actions.appendChild(storeLink);
  container.appendChild(actions);
}

export function renderNotFound(container, id) {
  container.textContent = "";
  container.hidden = false;
  const back = el("a", "back", "← Back to all deals");
  back.href = "#/";
  container.appendChild(back);
  container.appendChild(el("h2", null, "Deal not found"));
  container.appendChild(el("p", null, "There is no deal with the id “" + id + "”. It may have sold out and been removed."));
}
