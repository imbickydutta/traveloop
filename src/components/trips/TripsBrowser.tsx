"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MagnifyingGlass, WhatsappLogo, X } from "@phosphor-icons/react";
import { tripEnquiryUrl, whatsappUrl } from "@/data/departures";
import { formatINR } from "@/lib/trip-pricing";
import type { Trip } from "@/types/trip";

function matchesQuery(trip: Trip, query: string) {
  const haystack = [trip.name, trip.destination, ...trip.attractions].join(" ").toLowerCase();
  return haystack.includes(query.toLowerCase());
}

export default function TripsBrowser({ initialTrips }: { initialTrips: Trip[] }) {
  const [query, setQuery] = useState("");
  const trimmedQuery = query.trim();
  const filteredTrips = trimmedQuery ? initialTrips.filter((trip) => matchesQuery(trip, trimmedQuery)) : initialTrips;
  const months = [...new Set(filteredTrips.flatMap((trip) => trip.month))];

  return (
    <div className="relative isolate mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 sm:pb-24 sm:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_40%_90%_at_62%_0%,#2b2111_0%,transparent_82%)] opacity-70" />

      <header className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between lg:mb-10">
        <div>
          <h1 className="font-script text-[2rem] font-bold leading-tight sm:text-5xl lg:text-[3.5rem]">Upcoming group trips</h1>
          <p className="mt-3 text-sm text-white/70 sm:text-base">Small groups, typically 12–16 travellers.</p>
        </div>

        <div className="relative w-full md:w-72">
          <MagnifyingGlass size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#e8b84b]" />
          <input
            type="search"
            aria-label="Search destinations"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search destinations"
            className="w-full rounded-xl border border-white/15 bg-[#151515] py-3 pl-11 pr-11 text-sm text-white placeholder:text-white/55 focus:border-[#e8b84b] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-lg text-white/65 hover:text-white focus-visible:outline-2 focus-visible:outline-[#e8b84b]"
            >
              <X size={16} weight="bold" aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      {months.length === 0 ? (
        <EmptyState query={trimmedQuery} />
      ) : (
        <div className="space-y-10 sm:space-y-14">
          {months.map((month, monthIndex) => {
            const trips = filteredTrips.filter((trip) => trip.month.includes(month));

            return (
              <section key={month} aria-label={month}>
                <div className="mb-4 flex items-center gap-4 sm:mb-5">
                  <h2 className="shrink-0 font-script text-lg font-bold text-[#e8b84b] sm:text-2xl">{month}</h2>
                  <div aria-hidden="true" className="h-px flex-1 bg-white/15" />
                </div>
                <div className={trips.length === 1 ? undefined : "grid gap-5 md:grid-cols-2 md:gap-6"}>
                  {trips.map((trip, index) => (
                    <TripCard key={trip.id} trip={trip} wide={trips.length === 1} eager={monthIndex === 0 && index === 0} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

function TripCard({ trip, wide, eager }: { trip: Trip; wide: boolean; eager: boolean }) {
  const price = formatINR(trip.pricePerPaxINR, Number.isInteger(trip.pricePerPaxINR) ? 0 : 2);

  return (
    <article className={`group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#151515] shadow-[0_16px_42px_rgba(0,0,0,0.22)] transition-colors hover:border-[#e8b84b]/55 ${wide ? "md:grid md:grid-cols-[1.18fr_0.82fr]" : ""}`}>
      <div className={`relative isolate flex aspect-[3/2] items-end overflow-hidden bg-[#24211a] sm:aspect-[16/9] ${wide ? "md:aspect-auto md:min-h-[22rem]" : ""}`}>
        {trip.images[0] && (
          <Image
            src={trip.images[0]}
            alt=""
            fill
            loading={eager ? "eager" : undefined}
            sizes={wide ? "(min-width: 1280px) 720px, (min-width: 768px) 60vw, 100vw" : "(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"}
            className="-z-20 object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
          />
        )}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(0,0,0,0.96),rgba(0,0,0,0.48)_36%,transparent_72%)]" />

        {trip.status !== "available" ? (
          <p className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/75 px-3 py-1 text-xs font-semibold text-white sm:left-6 sm:top-6">
            {trip.status === "sold-out" ? "Sold out" : "Filling fast"}
          </p>
        ) : trip.seatsLeft != null && trip.seatsLeft < 8 ? (
          <p className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/75 px-3 py-1 text-xs font-semibold text-white sm:left-6 sm:top-6">
            {trip.seatsLeft} seats left
          </p>
        ) : null}

        <div className="w-full px-4 pb-4 pt-10 sm:px-6 sm:pb-6">
          <p className="mb-1.5 text-xs font-semibold text-[#f3d58f] sm:text-sm">
            {trip.dateDisplay} <span className="mx-1 text-white/55">·</span> {trip.durationShort}
          </p>
          <h3 className="max-w-xl text-pretty font-script text-[1.35rem] font-bold leading-tight text-white sm:text-3xl">
            {trip.name}
          </h3>
        </div>
      </div>

      <div className={`flex flex-1 flex-col p-4 sm:p-6 ${wide ? "md:p-7 lg:p-8" : ""}`}>
        <p className="text-pretty text-sm leading-relaxed text-white/80 sm:text-base">{trip.tagline}</p>
        {trip.attractions.length > 0 && (
          <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-sm">
            {trip.attractions.slice(0, 3).join(" · ")}
          </p>
        )}

        <div className="mt-auto pt-5">
          <div className="border-t border-white/12 pt-4">
            <p className="text-xs font-medium text-white/70">{trip.bookingDue ? "Estimated total per person" : "Price per person"}</p>
            <p className="mt-1 text-[1.65rem] font-bold leading-tight tracking-tight text-[#f3d58f] tabular-nums sm:text-3xl">{price}</p>
            {trip.bookingDue ? (
              <p className="mt-1 text-sm text-white/75"><strong className="font-semibold text-white">{trip.bookingDue}</strong> due at booking, incl. GST and TCS</p>
            ) : trip.bookingAdvance && (
              <p className="mt-1 text-sm text-white/75"><strong className="font-semibold text-white">{trip.bookingAdvance}</strong> booking advance</p>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <Link
              href={`/trips/${trip.slug}`}
              aria-label={`View itinerary for ${trip.name}`}
              className="inline-flex min-h-10 items-center gap-2 rounded-md text-sm font-bold text-[#e8b84b] after:absolute after:inset-0 after:z-10 after:cursor-pointer after:rounded-2xl after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[#e8b84b]"
            >
              View itinerary <ArrowRight size={17} weight="bold" aria-hidden="true" />
            </Link>
            <a
              href={tripEnquiryUrl(trip)}
              className="relative z-20 inline-flex min-h-10 items-center gap-2 rounded-md px-2 text-sm font-medium text-white/75 transition-colors hover:text-[#64e095] focus-visible:outline-2 focus-visible:outline-[#64e095]"
            >
              <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function EmptyState({ query }: { query: string }) {
  return (
    <section className="rounded-2xl border border-white/15 bg-[#151515] px-5 py-12 text-center">
      <h2 className="font-script text-xl font-bold">
        {query ? <>No trips found for &ldquo;{query}&rdquo;</> : "No upcoming trips"}
      </h2>
      <p className="mt-3 text-sm text-white/70">
        {query ? "Ask us about future group departures to this destination." : "Check back soon for new departures."}
      </p>
      {query && (
        <a
          href={whatsappUrl(`Hi! Are you planning any group trips to ${query}?`)}
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#e8b84b] px-5 text-sm font-bold text-black hover:bg-[#f3d58f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8b84b]"
        >
          <WhatsappLogo size={18} weight="bold" aria-hidden="true" /> Ask on WhatsApp
        </a>
      )}
    </section>
  );
}
