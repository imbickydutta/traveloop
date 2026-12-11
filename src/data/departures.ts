import { buildTripJourney, tripItineraries } from "@/data/trip-itineraries";
import type { Trip, TripPageConfig } from "@/types/trip";
import { calculateTripPricing, formatINR, formatUSD, type TripPricing } from "@/lib/trip-pricing";

export const departures = [
  {
    slug: "kenya-safari", name: "Wild Horizons of Kenya", image: "kenya",
    destination: "Kenya", flag: "🇰🇪", accent: "#e8b84b", startDate: "2027-01-08", endDate: "2027-01-16",
    stops: ["Amboseli", "Lake Naivasha", "Lake Nakuru", "Masai Mara", "Nairobi"],
    dates: "8–16 January 2027", month: "January 2027", duration: "7 nights",
    summary: "Game drives in Amboseli and the Masai Mara, with stops at Lake Naivasha and Lake Nakuru.",
    pricing: {
      advanceINR: 45000, balanceUSD: 1760, exampleRate: 94, gstPercent: 5, tcsPercent: 2,
      tcsBase: "package", fractionDigits: 0, tipsUSD: 50,
      balanceTerms: "Confirm the final payment deadline when booking.",
    },
    included: [
      "Seven nights of accommodation: two in Amboseli, one at Lake Naivasha, one at Lake Nakuru, two in the Masai Mara, and one in Nairobi.",
      "A private 4×4 safari vehicle for the group, a safari driver-guide, and scheduled airport and inter-lodge transfers.",
      "Itinerary meals from lunch on the first safari day through breakfast on departure day, including packed meals and the Indian farewell dinner.",
      "All scheduled game drives and national park and reserve entry tickets.",
      "Hell’s Gate National Park visit with cycling or vehicle-assisted exploration for non-riders.",
      "Lake Naivasha boat ride, guided Crescent Island walk, Maasai village visit, and Giraffe Centre visit.",
      "Masai Mara sundowner with drinks and snacks, subject to operator arrangements and park rules.",
      "Kenya eTA arranged and provided by Bidesh & Beyond.",
    ],
    excluded: [
      "USD 50 per person in safari driver-guide and lodge tips, payable directly on tour.",
      "International flights, travel and medical insurance, and yellow fever vaccination, arranged and paid for by the traveller.",
      "Personal purchases, laundry, minibar, room service, and other services outside the itinerary.",
      "Beverages outside those included with scheduled meals and the sundowner.",
      "Optional balloon safaris, extra activities, early check-in, and late checkout.",
      "Any services, meals, or activities outside the itinerary.",
    ],
  },
  {
    slug: "kazakhstan", name: "Kazakhstan in Winter", image: "kazakhstan",
    destination: "Kazakhstan", flag: "🇰🇿", accent: "#88d4ff", startDate: "2027-01-24", endDate: "2027-01-30",
    stops: ["Astana", "Burabay", "Almaty", "Kolsai and Kaindy", "Shymbulak"],
    dates: "24–30 January 2027", month: "January 2027", duration: "7 days · 6 nights",
    summary: "From Astana and snowy Burabay to Almaty, alpine lakes and the slopes of Shymbulak.",
    pricing: {
      advanceINR: 30000, balanceUSD: 900, exampleRate: 94, gstPercent: 5, tcsPercent: 2,
      tcsBase: "package-plus-gst", fractionDigits: 2, tipsUSD: 40,
      balanceTerms: "Due 45 days before departure. Confirm payment timing when booking.",
    },
    included: [
      "Six hotel nights with breakfast on the hotel-inclusive itinerary: three in Astana and three in Almaty.",
      "Private airport transfers, city tours, and excursions. Winter-equipped Mercedes-Benz Sprinter VIP vehicles are planned for the main route, subject to supplier confirmation.",
      "Domestic Astana–Almaty flight arranged by Bidesh & Beyond. Flight details and baggage allowance will be confirmed.",
      "English-speaking local guides, local coordination, and 24/7 emergency assistance.",
      "Scheduled attraction entry tickets and permits, plus local high-clearance 4×4 transport for the Kaindy approach when accessible.",
      "Six breakfasts, including one packed breakfast, seven lunches, and seven dinners, including the 29 January farewell dinner.",
      "Two bottles of packaged drinking water per person per day.",
    ],
    excluded: [
      "International flights to and from Kazakhstan, arranged separately by the traveller.",
      "Travel and medical insurance.",
      "USD 40 per person in tips and gratuities, payable locally during the tour.",
      "Personal expenses and hotel extras such as laundry, minibar, room service, and shopping.",
      "Meals and drinks outside the itinerary, optional activities, and equipment rental.",
      "Anything outside the itinerary.",
    ],
  },
  {
    slug: "bali-vibes", name: "Bali with Nusa Penida", image: "bali",
    destination: "Bali", flag: "🇮🇩", accent: "#00d4aa", startDate: "2027-02-12", endDate: "2027-02-20",
    stops: ["Bedugul", "Uluwatu", "Nusa Penida", "Kintamani", "Ubud"],
    dates: "12–20 February 2027", month: "February 2027", duration: "9 days",
    summary: "Ubud’s rice terraces, Uluwatu’s sea temple and two nights on Nusa Penida.",
    pricing: {
      advanceINR: 30000, balanceUSD: 550, exampleRate: 98, gstPercent: 5, tcsPercent: 2,
      tcsBase: "package-plus-gst", fractionDigits: 0, tipsUSD: 50,
      balanceTerms: "Due 45 days before departure through the authorised forex partner.",
    },
    included: [
      "Five nights in Bali and two nights in Nusa Penida at 4- or 5-star category hotels.",
      "Visa assistance coordinated by Bidesh & Beyond.",
      "All airport transfers, intercity transport, and return speedboat transfers to Nusa Penida.",
      "Dedicated trip manager throughout the tour.",
      "Entry tickets for all scheduled attractions.",
      "Seven breakfasts, five lunches, and seven dinners, with Indian and Indonesian meals.",
      "Welcome garland on arrival at Bali airport.",
      "Tegalalang Rice Terraces, Handara Gate, and Ulun Danu Temple.",
      "Melasti Beach, Uluwatu Temple, and the Kecak dance show.",
      "Nusa Penida’s east coast: Tree House, Atuh Beach, and Diamond Beach.",
      "Nusa Penida’s west coast: Angel’s Billabong, Broken Beach, and Kelingking Beach.",
      "Tegenungan Waterfall, Luwak coffee plantation, Mount Batur, and Ubud Market.",
      "Welcome dinner and farewell gala dinner.",
    ],
    excluded: [
      "International return flights between India and Bali, booked independently.",
      "Travel and medical insurance.",
      "Approximately USD 50 per person in tips and gratuities for guides, drivers, and hotel staff.",
      "Packaged drinking water, alcoholic beverages, and soft drinks.",
      "Optional activities such as the Bali Swing, ATV rides, river rafting, water sports, snorkelling, and spa treatments.",
      "Personal expenses such as laundry and shopping.",
      "Anything outside the listed inclusions.",
    ],
  },
  {
    slug: "vietnam", name: "Vietnam: Golden Bridges & Emerald Waters", image: "vietnam",
    destination: "Vietnam", flag: "🇻🇳", accent: "#f8a86b", startDate: "2027-04-02", endDate: "2027-04-10",
    stops: ["Da Nang", "Hoi An", "Ba Na Hills", "Hanoi", "Ninh Binh", "Halong Bay"],
    dates: "2–10 April 2027", month: "April 2027", duration: "9 days",
    summary: "Lantern-lit Hoi An, the Golden Bridge at Ba Na Hills, Ninh Binh and a Halong Bay cruise.",
    pricing: {
      advanceINR: 35000, balanceUSD: 870, exampleRate: 94, gstPercent: 5, tcsPercent: 2,
      tcsBase: "package-plus-gst", fractionDigits: 2, tipsUSD: 40,
      balanceTerms: "Due 30 days before departure, payable in INR at the exchange rate when you pay.",
    },
    included: [
      "Airport transfers within Vietnam for arrivals, departures, and scheduled intercity travel.",
      "Premium hotel accommodation for two nights in Da Nang and three nights in Hanoi.",
      "One night in the French Village at Ba Na Hills.",
      "One night on a five-star Halong Bay cruise.",
      "Return cable car tickets at Ba Na Hills.",
      "All scheduled sightseeing and attraction entry tickets.",
      "Han River cruise at Dragon Bridge and the fire and water show.",
      "Hoi An Ancient Town and a lantern boat ride on the Hoai River.",
      "Trang An UNESCO sampan boat journey in Ninh Binh.",
      "Cyclo tour of Hanoi’s Old Quarter.",
      "Alpine Coaster and other complimentary rides covered by Ba Na Hills admission, subject to operation and ride rules.",
      "Daily Indian buffet breakfast, lunch, and dinner throughout the tour.",
      "Dedicated trip leader throughout the tour.",
      "Vietnam visa arranged and processed by Bidesh & Beyond.",
    ],
    excluded: [
      "International return flights between India and Vietnam, arranged independently.",
      "Travel and medical insurance.",
      "USD 40 per person in tips and gratuities for guides, drivers, and cruise staff, calculated at USD 5 per day.",
      "Minibar, in-room water bottles, cruise add-ons, and hotel extras outside the listed inclusions.",
      "Optional water sports and adventure add-ons.",
      "Personal expenses such as laundry, beverages, and shopping.",
      "Anything outside the listed inclusions.",
    ],
  },
] satisfies { slug: keyof typeof tripItineraries; pricing: TripPricing; [key: string]: unknown }[];

export type Departure = (typeof departures)[number];

export function whatsappUrl(message: string) {
  return `https://wa.me/917001347896?text=${encodeURIComponent(message)}`;
}

export function tripEnquiryUrl(trip: Pick<Trip, "name" | "dateDisplay">) {
  return whatsappUrl(`Hi! I’m interested in ${trip.name} (${trip.dateDisplay}). Could you share current availability and the total price per person?`);
}

export function toTrip(departure: Departure): Trip {
  const pricing = calculateTripPricing(departure.pricing);
  return {
    id: departure.slug,
    slug: departure.slug,
    name: departure.name,
    destination: departure.destination,
    flag: departure.flag,
    tagline: departure.summary,
    images: [
      `/images/trips/2027/${departure.image}.jpg`,
      ...tripItineraries[departure.slug].slice(0, 3).map((day) => day.photo.src),
    ],
    dateDisplay: departure.dates,
    startDate: departure.startDate,
    endDate: departure.endDate,
    durationShort: departure.duration,
    month: [departure.month],
    pricePerPaxINR: pricing.total,
    bookingDue: formatINR(pricing.booking.total, Number.isInteger(pricing.booking.total) ? 0 : 2),
    bookingAdvance: formatINR(departure.pricing.advanceINR),
    attractions: departure.stops,
    type: "group",
    status: "available",
    accentColor: departure.accent,
  };
}

export function toTripPageConfig(departure: Departure): TripPageConfig {
  const trip = toTrip(departure);
  const bookingAmount = formatINR(departure.pricing.advanceINR);
  const finalPayment = formatUSD(departure.pricing.balanceUSD);
  return {
    trip,
    accent: trip.accentColor,
    heroImage: trip.images[0],
    heroLabel: `${trip.flag} ${trip.destination} · Group trip`,
    heroTitle: trip.name,
    heroTagline: trip.tagline,
    heroStats: [
      { label: "Dates", value: trip.dateDisplay },
      { label: "Duration", value: trip.durationShort },
      { label: "Estimated total per person", value: formatINR(trip.pricePerPaxINR, departure.pricing.fractionDigits) },
    ],
    introLines: ["Small-group trips typically have 12–16 travellers.", ""],
    marqueeDestinations: departure.stops,
    days: buildTripJourney(tripItineraries[departure.slug], departure.startDate),
    inclusions: departure.included,
    exclusions: departure.excluded,
    bookingAmount,
    finalPayment,
    pricing: departure.pricing,
    disclaimers: [],
  };
}
