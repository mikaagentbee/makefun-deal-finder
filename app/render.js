// Rendering for Bargain Beacon.
// One job: turn deals into HTML — the stats bar, the deal cards and the
// single-deal detail page. No data fetching happens here; the deals come
// from deals.js and the numbers from verdict.js.

import { discountPct, money, priceLabel, wasLabel, saving, verdictLabel, checkedLabel } from "./verdict.js";

function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function statsBarHTML(allDeals, stores, categories) {
  const totalSaving = allDeals.reduce((sum, d) => sum + (d.was - d.price), 0);
  const newLows = allDeals.filter((d) => d.verdict === "new-low").length;
  return (
    `<div class="stat"><strong>${allDeals.length}</strong><span>deals checked</span></div>` +
    `<div class="stat"><strong>${stores.length}</strong><span>stores</span></div>` +
    `<div class="stat"><strong>${categories.length}</strong><span>categories</span></div>` +
    `<div class="stat"><strong>${newLows}</strong><span>new lows</span></div>` +
    `<div class="stat"><strong>${money(totalSaving)}</strong><span>total savings</span></div>`
  );
}

export function cardHTML(deal) {
  const pct = discountPct(deal);
  return (
    `<article class="card" data-id="${esc(deal.id)}">` +
    `<div class="card-top"><span class="store">${esc(deal.store)}</span>` +
    `<span class="cat">${esc(deal.category)}</span></div>` +
    `<h3><a href="#/deal/${esc(deal.id)}">${esc(deal.title)}</a></h3>` +
    `<div class="prices"><span class="sale">${priceLabel(deal)}</span>` +
    `<span class="was">${wasLabel(deal)}</span>` +
    `<span class="off">-${pct}%</span></div>` +
    `<p class="save">Save ${money(saving(deal))} · ${deal.per ? "per month" : "one-off"}</p>` +
    `<p class="verdict verdict-${esc(deal.verdict)}">${verdictLabel(deal)} — ${esc(deal.evidence)}</p>` +
    (deal.note ? `<p class="note">${esc(deal.note)}</p>` : "") +
    `<p class="checked">Checked ${checkedLabel(deal.checked)} · ${esc(deal.source)}</p>` +
    `<a class="cta" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>` +
    `</article>`
  );
}

export function gridHTML(shownDeals) {
  if (shownDeals.length === 0) {
    return `<p class="empty">No deals match those filters. Clear the search or lower the minimum discount.</p>`;
  }
  return `<div class="grid">` + shownDeals.map(cardHTML).join("") + `</div>`;
}

export function detailHTML(deal) {
  const pct = discountPct(deal);
  return (
    `<article class="detail">` +
    `<p class="back"><a href="#/">&larr; Back to all deals</a></p>` +
    `<div class="card-top"><span class="store">${esc(deal.store)}</span>` +
    `<span class="cat">${esc(deal.category)}</span></div>` +
    `<h2>${esc(deal.title)}</h2>` +
    `<div class="prices big"><span class="sale">${priceLabel(deal)}</span>` +
    `<span class="was">${wasLabel(deal)}</span>` +
    `<span class="off">-${pct}%</span></div>` +
    `<p class="save">You save ${money(saving(deal))} (${pct}% off the usual price).</p>` +
    `<p class="verdict verdict-${esc(deal.verdict)}">${verdictLabel(deal)} — ${esc(deal.evidence)}</p>` +
    (deal.note ? `<p class="note">${esc(deal.note)}</p>` : "") +
    `<dl class="facts">` +
    `<dt>Store</dt><dd>${esc(deal.store)}</dd>` +
    `<dt>Sale price</dt><dd>${priceLabel(deal)}</dd>` +
    `<dt>Usual price</dt><dd>${wasLabel(deal)}</dd>` +
    `<dt>Discount</dt><dd>-${pct}% (save ${money(saving(deal))})</dd>` +
    `<dt>Price checked</dt><dd>${checkedLabel(deal.checked)}</dd>` +
    `<dt>Where checked</dt><dd>${esc(deal.source)}</dd>` +
    `</dl>` +
    `<a class="cta big" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>` +
    `<p class="fineprint">Prices change fast on Black Friday. This price was read at the store or in the source named above on ${checkedLabel(deal.checked)}; check the store page before you buy.</p>` +
    `</article>`
  );
}

export function notFoundHTML(id) {
  return `<p class="empty">No deal with the id “${esc(id)}”. <a href="#/">Back to all deals</a>.</p>`;
}
