import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import TheLineUp from "@/components/home/TheLineUp";
import NoPlansCTAv2 from "@/components/home/NoPlansCTAv2";
import PastTripsFooter from "@/components/home/PastTripsFooter";
import { departures, toTrip } from "@/data/departures";

export default function HomePage() {
  const trips = departures.map(toTrip);
  return (
    <main className="snap-y snap-mandatory sm:snap-none lg:snap-y lg:snap-mandatory h-[100dvh] overflow-y-scroll">
      <Navbar />
      <HeroSection />
      <TheLineUp trips={trips} />
      <NoPlansCTAv2 />
      <PastTripsFooter />
    </main>
  );
}
