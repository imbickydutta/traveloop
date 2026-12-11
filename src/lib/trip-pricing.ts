export interface TripPricing {
  advanceINR: number;
  balanceUSD: number;
  exampleRate: number;
  gstPercent: number;
  tcsPercent: number;
  tcsBase: "package" | "package-plus-gst";
  fractionDigits: 0 | 2;
  balanceTerms: string;
  tipsUSD: number;
}

export function formatINR(amount: number, fractionDigits = 0) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(amount);
}

export function formatUSD(amount: number) {
  return `USD ${amount.toLocaleString("en-IN")}`;
}

export function calculateTripPricing(pricing: TripPricing) {
  const scale = 10 ** pricing.fractionDigits;
  const round = (amount: number) => Math.round(amount * scale) / scale;
  const balanceINR = round(pricing.balanceUSD * pricing.exampleRate);
  const packageINR = pricing.advanceINR + balanceINR;
  const gst = round(packageINR * pricing.gstPercent / 100);
  const tcsBaseINR = pricing.tcsBase === "package-plus-gst" ? packageINR + gst : packageINR;
  const tcs = round(tcsBaseINR * pricing.tcsPercent / 100);
  const total = round(packageINR + gst + tcs);
  const bookingGST = round(pricing.advanceINR * pricing.gstPercent / 100);
  const bookingTCSBase = pricing.tcsBase === "package-plus-gst" ? pricing.advanceINR + bookingGST : pricing.advanceINR;
  const bookingTCS = round(bookingTCSBase * pricing.tcsPercent / 100);
  const bookingTotal = round(pricing.advanceINR + bookingGST + bookingTCS);

  // Allocate any rounding difference to the final payment so both payments match the quote.
  return {
    total,
    booking: { base: pricing.advanceINR, gst: bookingGST, tcs: bookingTCS, total: bookingTotal },
    balance: { base: balanceINR, gst: round(gst - bookingGST), tcs: round(tcs - bookingTCS), total: round(total - bookingTotal) },
  };
}
