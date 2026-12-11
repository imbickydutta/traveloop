import type { ItineraryDay } from "@/types/trip";

const images = "/images/trips/2027";

export const baliItinerary = [
  {
    location: "Your departure airport → Bali",
    title: "Fly to Bali",
    description: "Check in for your flight and set off for Bali. You’ll meet the group after landing the next day.",
    note: "International flights are booked separately.",
    photo: { src: `${images}/bali-day-1.webp`, alt: "Temple pavilions above the waves on Bali’s coast", position: "50% 63%" },
  },
  {
    location: "Ngurah Rai Airport → Hotel",
    title: "Arrive and meet the group",
    description: "Meet our local team at Ngurah Rai International Airport for a flower-garland welcome and a transfer to your hotel. Take the rest of the afternoon to settle in or explore nearby, then join the group for a welcome dinner.",
    note: "Welcome dinner · Overnight in Bali",
    photo: { src: `${images}/bali-day-2.webp`, alt: "Hotel courtyard and pool in Bali" },
  },
  {
    location: "Tegalalang → Bedugul",
    title: "Rice terraces and highland temples",
    description: "Start at the Tegalalang Rice Terraces, then head into the highlands for photo stops at Handara Gate and a visit to Ulun Danu Temple on Lake Beratan.",
    note: "The Bali Swing is optional and paid separately.",
    photo: { src: `${images}/bali-day-3.webp`, alt: "Green terraces in Bali", position: "50% 45%" },
  },
  {
    location: "Nusa Dua → Melasti Beach → Uluwatu",
    title: "South Bali and sunset at Uluwatu",
    description: "Start in Nusa Dua, where you can try water sports, then stop at Melasti Beach on Bali’s southern coast. In the evening, visit the clifftop Uluwatu Temple and watch the Kecak fire dance at sunset.",
    note: "Nusa Dua water sports are optional and paid separately.",
    photo: { src: `${images}/bali-uluwatu.webp`, alt: "Uluwatu Temple above a cliff on the Indian Ocean", position: "50% 35%" },
  },
  {
    location: "Bali → East Nusa Penida",
    title: "Cross to Nusa Penida",
    description: "Take an early speedboat from Bali and check in at the beachfront property. Explore the east coast’s viewpoints at the Tree House, Atuh Beach and Diamond Beach.",
    note: "Early start · Overnight on Nusa Penida · Speedboat subject to sea conditions",
    photo: { src: `${images}/bali-day-5.webp`, alt: "Limestone sea stacks and turquoise water on Nusa Penida’s east coast", position: "50% 48%" },
  },
  {
    location: "West Nusa Penida",
    title: "Explore Nusa Penida’s west coast",
    description: "Spend the morning at the beachfront property or opt for a manta ray snorkelling trip. In the afternoon, visit Angel’s Billabong and Broken Beach before taking in the cliff views at Kelingking Beach.",
    note: "Snorkelling is optional and paid separately · Overnight on Nusa Penida",
    photo: { src: `${images}/bali-day-6.webp`, alt: "Kelingking Beach and its narrow green headland", position: "50% 50%" },
  },
  {
    location: "Nusa Penida → Kintamani → Ubud",
    title: "Mount Batur and Ubud Market",
    description: "Return to Bali for Tegenungan Waterfall and a visit to a Luwak coffee plantation. Take in the Mount Batur and caldera views from Kintamani before browsing the handicraft and textile stalls at Ubud Market.",
    note: "Return speedboat · Overnight in Bali",
    photo: { src: `${images}/bali-day-7.webp`, alt: "Mount Batur and the volcanic landscape around Kintamani" },
  },
  {
    location: "Bali",
    title: "Free day and farewell dinner",
    description: "Spend the day at your own pace. Book a massage, visit a beach club, explore cafés or stay by the pool. In the evening, the group comes together for a farewell gala dinner with music and dancing.",
    note: "Leisure activities are paid separately · Farewell dinner included",
    photo: { src: `${images}/bali-beach-club.webp`, alt: "Beach club on the Bali coast", position: "50% 57%" },
  },
  {
    location: "Hotel → Ngurah Rai Airport",
    title: "Breakfast and departure",
    description: "Have breakfast at the hotel, then take your airport transfer to Ngurah Rai International Airport for your onward flight.",
    note: "Breakfast and airport transfer included.",
    photo: { src: `${images}/bali-day-9.webp`, alt: "Pool overlooking the ocean and a distant mountain", position: "50% 43%" },
  },
] satisfies ItineraryDay[];
