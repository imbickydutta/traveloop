import type { ReactNode } from "react";
import { tripInformation } from "@/data/trip-information";

function Accordion({ title, accent, children }: { title: string; accent: string; children: ReactNode }) {
  return (
    <details className="group rounded-2xl border border-white/15 bg-[#121212]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-semibold hover:bg-white/5 focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden="true" className="text-xl leading-none group-open:hidden" style={{ color: accent }}>+</span>
        <span aria-hidden="true" className="hidden text-xl leading-none group-open:inline" style={{ color: accent }}>−</span>
      </summary>
      <div className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-white/80">
        {children}
      </div>
    </details>
  );
}

export default function TripInformation({ slug, advance, accent, enquiryUrl }: { slug: string; advance: string; accent: string; enquiryUrl: string }) {
  const information = tripInformation[slug];
  if (!information) return null;

  const { cancellation, terms, travel, booking } = information;

  return (
    <section id="trip-information" aria-labelledby="trip-information-heading" className="mb-14 scroll-mt-24">
      <h2 id="trip-information-heading" className="mb-5 font-script text-2xl font-bold sm:text-3xl">Before you book</h2>
      <div className="space-y-3">
        <Accordion title="Cancellation & refund policy" accent={accent}>
          <p>{cancellation.beforeDeparture}</p>
          <p className="mt-2 font-semibold text-white">The {advance} booking advance is non-refundable.</p>
          <table className="my-4 w-full border-collapse text-left">
            <thead className="bg-white/[0.06] text-white">
              <tr>
                <th scope="col" className="w-2/5 px-3 py-2">Before departure</th>
                <th scope="col" className="px-3 py-2">Final payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {cancellation.windows.map(([timing, balance]) => (
                <tr key={timing}>
                  <th scope="row" className="px-3 py-3 align-top font-medium text-white">{timing}</th>
                  <td className="px-3 py-3 align-top">{balance}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            {cancellation.request}
            {cancellation.email && <> <a href={`mailto:${cancellation.email}`} className="break-all underline underline-offset-2">{cancellation.email}</a>.</>}
          </p>
        </Accordion>
        <Accordion title="Other booking terms" accent={accent}>
          <dl className="space-y-4">
            {terms.map(({ title, body }) => (
              <div key={title}>
                <dt className="font-semibold text-white">{title}</dt>
                <dd>{body}</dd>
              </div>
            ))}
          </dl>
        </Accordion>
        <Accordion title="Important travel information" accent={accent}>
          <dl className="space-y-4">
            {travel.map(({ title, body, link }) => (
              <div key={title}>
                <dt className="font-semibold text-white">{title}</dt>
                <dd>
                  <p>{body}</p>
                  {link && <a href={link.href} className="mt-1 inline-block underline underline-offset-2">{link.label}</a>}
                </dd>
              </div>
            ))}
          </dl>
        </Accordion>
        <Accordion title="How to book" accent={accent}>
          <p>{booking}</p>
          <a href={enquiryUrl} className="mt-2 inline-block font-semibold underline underline-offset-2" style={{ color: accent }}>Enquire on WhatsApp</a>
        </Accordion>
      </div>
    </section>
  );
}
