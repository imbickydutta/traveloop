import Image from "next/image";
import type { TripArchivePhoto } from "@/data/trip-archives";

export default function TripArchiveGallery({ photos }: { photos: TripArchivePhoto[] }) {
  return (
    <section id="past-trips" aria-labelledby="past-trips-heading" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16">
      <h2 id="past-trips-heading" className="mb-6 font-script text-2xl font-bold sm:text-3xl">Photos from past trips</h2>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {photos.map(({ file, caption, alt, position }) => (
          <figure key={file} className="overflow-hidden rounded-xl border border-white/15 bg-[#151515] sm:rounded-2xl">
            <div className="relative aspect-[4/3]">
              <Image
                src={`/images/trips/archive/${file}.webp`}
                alt={alt}
                fill
                sizes="(min-width: 1152px) 350px, (min-width: 1024px) 33vw, 50vw"
                className="object-cover"
                style={{ objectPosition: position }}
              />
            </div>
            <figcaption className="px-3 py-2.5 text-xs font-medium text-white/85 sm:px-4 sm:py-3 sm:text-sm">
              {caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
