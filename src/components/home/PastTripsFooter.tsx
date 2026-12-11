"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play, WhatsappLogo } from "@phosphor-icons/react";
import { socialLinks } from "@/components/shared/social-links";
import { whatsappUrl } from "@/data/departures";
import { tripArchives, type TripArchivePhoto } from "@/data/trip-archives";

const archivePhotos = Object.values(tripArchives).flatMap((photos) => photos ?? []);
const photoRows = archivePhotos.length >= 12
  ? [archivePhotos.filter((_, index) => index % 2 === 0), archivePhotos.filter((_, index) => index % 2 !== 0)]
  : [archivePhotos];

const contactLinks = [
  ...socialLinks,
  { label: "WhatsApp", href: whatsappUrl("Hi! I’d like to know more about your upcoming group trips."), Icon: WhatsappLogo },
];

function PhotoRow({ photos, reverse, paused }: { photos: TripArchivePhoto[]; reverse: boolean; paused: boolean }) {
  return (
    <div className="overflow-hidden motion-reduce:overflow-x-auto" aria-label="Past trip photos">
      <div
        className="flex w-max motion-safe:animate-[marquee_65s_linear_infinite]"
        style={{ animationDirection: reverse ? "reverse" : "normal", animationPlayState: paused ? "paused" : "running" }}
      >
        {[false, true].map((duplicate) => (
          <ul
            key={String(duplicate)}
            aria-hidden={duplicate || undefined}
            className={`flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4 ${duplicate ? "motion-reduce:hidden" : ""}`}
          >
            {photos.map(({ file, alt, position }) => (
              <li key={file} className="relative aspect-[3/2] h-[clamp(7rem,18svh,12rem)] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#181818]">
                <Image
                  src={`/images/trips/archive/${file}.webp`}
                  alt={duplicate ? "" : alt}
                  fill
                  sizes="(min-width: 1000px) 288px, (min-width: 640px) 230px, 200px"
                  className="object-cover"
                  style={{ objectPosition: position }}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function PastTripsFooter() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-labelledby="past-trips-heading" className="flex min-h-[100dvh] snap-start flex-col justify-center bg-[#0a0a0a] pt-20 text-white">
      <div className="flex flex-1 flex-col justify-center gap-5 py-7 sm:gap-7 sm:py-10">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
          <h2 id="past-trips-heading" className="font-script text-2xl font-bold sm:text-4xl">Photos from past trips</h2>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/25 px-3 py-2 text-xs font-semibold text-white/85 hover:border-white/60 focus-visible:outline-2 focus-visible:outline-[#e8b84b] motion-reduce:hidden"
          >
            {paused ? <Play size={14} weight="fill" aria-hidden="true" /> : <Pause size={14} weight="fill" aria-hidden="true" />}
            {paused ? "Play photos" : "Pause photos"}
          </button>
        </div>
        <div className="space-y-3 sm:space-y-4">
          {photoRows.map((photos, index) => (
            <PhotoRow key={index} photos={photos} reverse={index % 2 === 1} paused={paused} />
          ))}
        </div>
      </div>

      <footer className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-script text-sm font-semibold text-white/85">Bidesh and Beyond</p>
          <nav aria-label="Social and contact links">
            <ul className="flex flex-wrap gap-x-5 gap-y-3">
              {contactLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} className="inline-flex items-center gap-2 rounded text-sm text-white/75 hover:text-[#e8b84b] focus-visible:outline-2 focus-visible:outline-[#e8b84b]">
                    <Icon size={19} weight="regular" aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>
    </section>
  );
}
