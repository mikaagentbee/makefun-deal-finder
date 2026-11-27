// Filtering and sorting for Bargain Beacon.
// One job: given the full deal list and the current filter state, return
// the deals to show, in the order the shopper asked for.

export function defaultState() {
  return {
    query: "",
    category: "All",
    store: "All",
    minDiscount: 0,
    verdict: "All",
    sort: "discount",
  };
}

function matches(deal, state) {
  if (state.category !== "All" && deal.category !== state.category) return false;
  if (state.store !== "All" && deal.store !== state.store) return false;
  if (state.verdict === "new-low" && deal.verdict !== "new-low") return false;
  if (state.verdict === "strong-plus" && deal.verdict === "routine") return false;
  const pct = Math.round(((deal.was - deal.price) / deal.was) * 100);
  if (pct < state.minDiscount) return false;
  if (state.query) {
    const hay = (deal.title + " " + deal.store + " " + deal.category).toLowerCase();
    const words = state.query.toLowerCase().trim().split(/\s+/);
    if (!words.every((w) => hay.includes(w))) return false;
  }
  return true;
}

const SORTERS = {
  discount: (a, b) => pctOf(b) - pctOf(a),
  saving: (a, b) => b.was - b.price - (a.was - a.price),
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
};

function pctOf(deal) {
  return ((deal.was - deal.price) / deal.was) * 100;
}

export function applyFilters(allDeals, state) {
  const shown = allDeals.filter((d) => matches(d, state));
  const sortFn = SORTERS[state.sort] || SORTERS.discount;
  return shown.slice().sort(sortFn);
}

export function countByVerdict(allDeals) {
  const counts = { "new-low": 0, strong: 0, routine: 0 };
  for (const d of allDeals) counts[d.verdict] += 1;
  return counts;
}
