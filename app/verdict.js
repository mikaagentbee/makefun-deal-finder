// Verdict and price math for Bargain Beacon.
// One job: turn a deal's two prices into the numbers and labels the
// cards show, so the discount on screen always matches the two prices.

export const VERDICTS = {
  "new-low": { label: "NEW LOW", hint: "Lowest price tracked for this product" },
  strong: { label: "STRONG PRICE", hint: "A deep, genuine cut" },
  routine: { label: "ROUTINE SALE", hint: "A real cut, but a modest or common one" },
};

export function discountPct(deal) {
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function saving(deal) {
  return deal.was - deal.price;
}

export function money(amount) {
  return "$" + amount.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export function priceLabel(deal) {
  return money(deal.price) + (deal.per ? "/" + deal.per : "");
}

export function wasLabel(deal) {
  return money(deal.was) + (deal.per ? "/" + deal.per : "");
}

export function verdictLabel(deal) {
  return VERDICTS[deal.verdict].label;
}

export function verdictHint(deal) {
  return VERDICTS[deal.verdict].hint;
}

export function checkedLabel(checked) {
  const d = new Date(checked);
  return (
    d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) +
    ", " +
    d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) +
    " UTC"
  );
}
