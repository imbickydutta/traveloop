import Navbar from "@/components/layout/Navbar";
import TripsBrowser from "@/components/trips/TripsBrowser";
import { departures, toTrip } from "@/data/departures";

export const metadata = { title: "Upcoming Group Trips" };

export default function TripsPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar solid />
      <TripsBrowser initialTrips={departures.map(toTrip)} />
    </main>
  );
}
