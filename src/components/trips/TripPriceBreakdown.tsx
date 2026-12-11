import { calculateTripPricing, formatINR, formatUSD, type TripPricing } from "@/lib/trip-pricing";

export default function TripPriceBreakdown({ pricing, accent }: { pricing: TripPricing; accent: string }) {
  const breakdown = calculateTripPricing(pricing);
  const money = (amount: number) => formatINR(amount, pricing.fractionDigits);
  const tcsDetail = pricing.tcsBase === "package-plus-gst" ? "On this payment amount plus GST" : "On this payment amount before GST";
  const payments = [
    {
      title: "At booking",
      baseLabel: "Booking advance",
      detail: "The booking advance is non-refundable.",
      totalLabel: "Due at booking",
      amounts: breakdown.booking,
    },
    {
      title: "Final payment",
      baseLabel: "Remaining trip amount",
      baseDetail: `${formatUSD(pricing.balanceUSD)} × ${formatINR(pricing.exampleRate)}`,
      detail: pricing.balanceTerms,
      totalLabel: "Estimated final payment",
      amounts: breakdown.balance,
    },
  ];

  return (
    <>
      <div className="rounded-2xl border p-5 sm:p-6" style={{ borderColor: `${accent}45`, background: `${accent}14` }}>
        <h3 className="text-sm font-semibold">Estimated total per person</h3>
        <p className="mt-2 text-4xl font-black tabular-nums" style={{ color: accent }}>{money(breakdown.total)}</p>
        <p className="mt-2 text-sm text-white/75">Includes GST and TCS. Estimated at {formatINR(pricing.exampleRate)} per US dollar.</p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {payments.map(({ title, baseLabel, baseDetail, detail, totalLabel, amounts }, index) => (
          <section key={title} className="flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#121212]">
            <div className="border-b border-white/10 px-4 py-4 sm:px-5">
              <h3 className="text-base font-semibold">{index + 1}. {title}</h3>
              <p className="mt-1 text-sm text-white/70">{detail}</p>
            </div>
            <dl className="flex flex-1 flex-col divide-y divide-white/10 text-sm">
              <div className="flex justify-between gap-3 px-4 py-3 sm:px-5">
                <dt className="font-medium">
                  {baseLabel}
                  {baseDetail && <span className="mt-0.5 block text-xs font-normal text-white/65">{baseDetail}</span>}
                </dt>
                <dd className="shrink-0 font-semibold tabular-nums">{money(amounts.base)}</dd>
              </div>
              <div className="flex justify-between gap-3 px-4 py-3 sm:px-5">
                <dt>GST ({pricing.gstPercent}%)</dt>
                <dd className="shrink-0 font-semibold tabular-nums">{money(amounts.gst)}</dd>
              </div>
              <div className="flex flex-1 justify-between gap-3 px-4 py-3 sm:px-5">
                <dt>
                  TCS ({pricing.tcsPercent}%)
                  <span className="mt-0.5 block text-xs text-white/65">{tcsDetail}</span>
                </dt>
                <dd className="shrink-0 font-semibold tabular-nums">{money(amounts.tcs)}</dd>
              </div>
              <div className="flex justify-between gap-3 bg-white/[0.06] px-4 py-3 sm:px-5">
                <dt className="font-bold">{totalLabel}</dt>
                <dd className="shrink-0 font-black tabular-nums" style={{ color: accent }}>{money(amounts.total)}</dd>
              </div>
            </dl>
          </section>
        ))}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-white/65">
        GST and TCS are payable in INR. The exchange rate at payment determines the actual INR balance and total.
      </p>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-xl border border-white/10 px-4 py-3 sm:px-6">
        <div>
          <h3 className="text-sm font-semibold">Tips &amp; gratuities</h3>
          <p className="text-xs text-white/65">Payable separately on tour and excluded from the estimate.</p>
        </div>
        <p className="text-sm font-semibold tabular-nums">{formatUSD(pricing.tipsUSD)} per person</p>
      </div>
    </>
  );
}
