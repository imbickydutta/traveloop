import { notFound } from "next/navigation";
import TripArchiveGallery from "@/components/trips/TripArchiveGallery";
import TripPageTemplate from "@/components/trips/TripPageTemplate";
import { departures, toTripPageConfig } from "@/data/departures";
import { tripArchives } from "@/data/trip-archives";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return departures.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const trip = departures.find((departure) => departure.slug === slug);
  if (!trip) return {};
  return {
    title: trip.name,
    description: trip.summary,
    openGraph: {
      title: trip.name,
      description: trip.summary,
      images: [`/images/trips/2027/${trip.image}.jpg`],
    },
  };
}

export default async function TripPage({ params }: Props) {
  const { slug } = await params;
  const trip = departures.find((departure) => departure.slug === slug);
  if (!trip) notFound();
  const config = toTripPageConfig(trip);
  const photos = tripArchives[trip.slug];
  if (!photos?.length) return <TripPageTemplate {...config} />;

  return (
    <TripPageTemplate
      {...config}
      slots={{ ...config.slots, afterJourney: <TripArchiveGallery photos={photos} /> }}
    />
  );
}
