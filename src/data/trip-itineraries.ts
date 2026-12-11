import { baliItinerary } from "@/data/bali-itinerary";
import type { ItineraryDay, TripDay } from "@/types/trip";

const images = "/images/trips/2027";

function photo(name: string, alt: string) {
  return { src: `${images}/${name}.webp`, alt };
}

export const tripItineraries = {
  "bali-vibes": baliItinerary,
  "kenya-safari": [
    {
      location: "Your departure airport → Nairobi",
      title: "Fly to Kenya",
      description: "Depart for Nairobi and plan to arrive in time to meet your safari driver-guide the following day. The departure airport and flight routing are up to you.",
      note: "International flights are booked separately · Confirm your arrival time before booking.",
      photo: photo("kenya-day-1", "Sunset viewed from an aeroplane window"),
    },
    {
      location: "Nairobi → Amboseli",
      title: "Arrive and head to Amboseli",
      description: "Meet your driver-guide at Jomo Kenyatta International Airport and drive to Amboseli. Check in for lunch, then head out on an afternoon game drive if your arrival time allows.",
      note: "Drive of about 4–4½ hours · Lunch and dinner · Overnight in Amboseli",
      photo: photo("kenya-day-2", "Kilimanjaro’s snow-covered peak rising above clouds"),
    },
    {
      location: "Amboseli National Park",
      title: "A full day on safari",
      description: "Spend the day on a game drive in Amboseli, with a hot lunch planned inside the park. Return to the lodge in the afternoon to relax, then have dinner and a bonfire if the lodge is running one.",
      note: "Breakfast, lunch and dinner · Overnight in Amboseli",
      photo: photo("kenya-day-3", "Safari vehicles at the Amboseli National Park entrance"),
    },
    {
      location: "Amboseli → Lake Naivasha",
      title: "Cycle through Hell’s Gate",
      description: "Leave Amboseli for a lakeside stay near Naivasha. After lunch, explore Hell’s Gate National Park by bicycle or with vehicle assistance, depending on arrival time and park access.",
      note: "Drive of about 5½–6 hours · Overnight at Lake Naivasha",
      photo: photo("kenya-day-4", "Pool and gardens at a safari resort"),
    },
    {
      location: "Lake Naivasha → Lake Nakuru",
      title: "Boat safari, island walk and rhino country",
      description: "Take a boat safari on Lake Naivasha and walk with a guide on Crescent Island. Continue to Lake Nakuru for lunch and an evening game drive to look for rhinos, giraffes and other wildlife.",
      note: "Drive of about 1½–2 hours between the lakes · Overnight at Lake Nakuru",
      photo: photo("kenya-day-5", "Hippos in the water with birds along the lakeshore"),
    },
    {
      location: "Lake Nakuru → Masai Mara",
      title: "From Lake Nakuru to the Mara",
      description: "Start with an early game drive in Lake Nakuru, then have breakfast and check out. Drive to the Masai Mara for an afternoon game drive and dinner at camp.",
      note: "Drive of about 5½–6 hours · Overnight in the Masai Mara",
      photo: photo("kenya-day-6", "Flamingos gathered along the Lake Nakuru shoreline"),
    },
    {
      location: "Masai Mara National Reserve",
      title: "Full-day game drive and sundowner",
      description: "Set out early with a packed breakfast and spend the day looking for wildlife. Stop for a bush picnic lunch, continue the game drive and finish with a planned sundowner before returning to camp.",
      note: "Overnight in the Masai Mara · Sundowner subject to park rules and availability",
      photo: photo("kenya-day-7", "A herd of wildlife crossing through the water"),
    },
    {
      location: "Masai Mara → Nairobi",
      title: "Maasai village, giraffes and farewell dinner",
      description: "Check out early and visit a Maasai village. Drive to Nairobi with a packed lunch, stop at the Giraffe Centre and finish the day with a farewell dinner at an Indian restaurant.",
      note: "Drive of about 5½–6 hours · Overnight in Nairobi",
      photo: photo("kenya-day-8", "A giraffe among trees"),
    },
    {
      location: "Nairobi → Airport",
      title: "Fly home from Nairobi",
      description: "Have breakfast at the hotel or take a packed breakfast if your flight leaves early. Your airport transfer is scheduled around your booked flight from Jomo Kenyatta International Airport.",
      note: "Breakfast and airport transfer · Late checkout subject to availability and charges",
      photo: photo("kenya-day-9", "Sunrise over the Kenyan landscape"),
    },
  ],
  kazakhstan: [
    {
      location: "Astana airport → Astana",
      title: "Arrive in Astana",
      description: "Meet your local guide at Astana airport, have an Indian lunch and check in at your hotel. Spend the afternoon at your own pace, with an Ishim waterfront visit if the weather allows, then meet for dinner.",
      note: "Lunch and dinner · Overnight in Astana · Plan international flights to arrive on 24 January.",
      photo: photo("kazakhstan-day-1", "Astana skyline across the Ishim waterfront"),
    },
    {
      location: "Astana → Burabay → Astana",
      title: "The winter forests of Burabay",
      description: "Leave early for the pine forests and lakeside viewpoints of Burabay. See the Zhumbaktas and Okzhetpes rock formations, have a local lunch and return to Astana, with a stop at Khan Shatyr if time allows.",
      note: "About three hours each way in favourable conditions · Overnight in Astana",
      photo: photo("kazakhstan-day-2", "Snowy rock formations and pine forests around Burabay"),
    },
    {
      location: "Astana",
      title: "Mosques and the Baiterek Monument",
      description: "Visit Astana Grand Mosque, then head to the Baiterek Monument after lunch and go up to the observation deck if it’s open. Stop along Nurzhol Boulevard, with a visit to Hazrat Sultan Mosque if timing and prayer schedules allow.",
      note: "Modest dress for mosque visits · Overnight in Astana",
      photo: photo("kazakhstan-day-3", "Blue-domed mosque in Astana"),
    },
    {
      location: "Astana → Almaty",
      title: "Fly to Almaty and explore the city",
      description: "Take the domestic flight to Almaty and meet the local team for lunch and hotel check-in. Explore Panfilov Park and the wooden Ascension Cathedral, then stroll Arbat Street before dinner.",
      note: "Domestic flight included · Overnight in Almaty",
      photo: photo("kazakhstan-day-4", "Wooden Ascension Cathedral surrounded by snow"),
    },
    {
      location: "Almaty → Saty → Almaty",
      title: "Kolsai and Kaindy lakes",
      description: "Leave early with a packed breakfast for the alpine lakes near Saty. Stop at Lower Kolsai Lake and have lunch in Saty, then take a local 4×4 to Kaindy Lake if the approach is safe.",
      note: "About 5–6 hours each way · Lake access depends on winter conditions",
      photo: photo("kazakhstan-day-5", "Submerged spruce trunks at Kaindy Lake"),
    },
    {
      location: "Medeu → Shymbulak → Almaty",
      title: "Shymbulak and the farewell dinner",
      description: "Ride the gondola from Medeu toward Shymbulak’s Talgar Pass if lifts are operating. Return to Almaty for lunch and skyline views from Kok Tobe Hill, then get together for the farewell dinner.",
      note: "Gondola and Kok Tobe access depend on operating conditions · Overnight in Almaty",
      photo: photo("kazakhstan-day-6", "Snow-covered slopes and a gondola near Shymbulak"),
    },
    {
      location: "Almaty → Huns Ethnovillage → Airport",
      title: "Kazakh traditions and departure",
      description: "After checkout, visit Huns Ethnovillage for a winter cultural programme if available, then head to accessible viewpoints in Alma-Arasan Gorge. Have an early dinner before your airport transfer.",
      note: "Airport arrival planned for 9 pm · Cultural programme subject to weather and availability",
      photo: photo("kazakhstan-day-7", "Traditional yurts in a mountain setting"),
    },
  ],
  vietnam: [
    {
      location: "Your departure airport → Da Nang",
      title: "Fly to Vietnam",
      description: "Set off for Da Nang from your chosen airport. You’ll meet the group after landing the next day.",
      note: "International flights are booked separately.",
      photo: photo("vietnam-day-1", "Aeroplane wing above the clouds at sunset"),
    },
    {
      location: "Da Nang",
      title: "Arrive in Da Nang and cruise the Han River",
      description: "Transfer from the airport to your hotel. Visit the Lady Buddha at Linh Ung Pagoda, then board a Han River cruise for the Dragon Bridge fire and water show and join the group for dinner.",
      note: "Indian buffet dinner · Overnight in Da Nang",
      photo: photo("vietnam-day-2", "Dragon Bridge lit up over the Han River at night"),
    },
    {
      location: "Da Nang → Cam Thanh → Hoi An",
      title: "Basket boats and lantern-lit Hoi An",
      description: "Spend the morning at My Khe Beach and visit the caves and temples of the Marble Mountains. Ride a bamboo basket boat in Cam Thanh, then explore Hoi An Ancient Town and take a lantern boat on the Hoai River.",
      note: "Overnight in Da Nang",
      photo: photo("vietnam-day-3", "A group at a lantern-lit stop in Hoi An"),
    },
    {
      location: "Da Nang → Ba Na Hills",
      title: "Cable car to the French Village",
      description: "Ride the cable car up to Ba Na Hills and explore the cobbled streets and gardens of the French Village. Try the Alpine Coaster or visit Fantasy Park, then spend the night on the mountain.",
      note: "Overnight at Ba Na Hills · Rides depend on operating conditions and ride rules",
      photo: photo("vietnam-day-4", "French Village buildings in the mountains at Ba Na Hills"),
    },
    {
      location: "Ba Na Hills → Hanoi",
      title: "Golden Bridge at sunrise and Hanoi by cyclo",
      description: "Visit the Golden Bridge early, then have breakfast and descend by cable car. Fly to Hanoi and take a cyclo ride through the Old Quarter.",
      note: "Early start · Overnight in Hanoi",
      photo: photo("vietnam-day-5", "Golden Bridge held by two giant stone hands"),
    },
    {
      location: "Hanoi → Ninh Binh → Hanoi",
      title: "Hanoi sights and a sampan ride through Trang An",
      description: "Visit the Ho Chi Minh Mausoleum and the Incense Village before heading to Ninh Binh. Explore Hoa Lu Ancient Town and ride a sampan through Trang An’s limestone scenery and caves.",
      note: "Overnight in Hanoi",
      photo: photo("vietnam-day-6", "A river winding between limestone cliffs in Ninh Binh"),
    },
    {
      location: "Hanoi → Halong Bay",
      title: "Board the overnight Halong Bay cruise",
      description: "Board a five-star cruise and sail past Halong Bay’s limestone islands. You can opt to kayak, take in sunset from the deck or try squid fishing after dark.",
      note: "Overnight on the cruise · Kayaking is optional",
      photo: photo("vietnam-day-7", "Overnight cruise ship among Halong Bay’s limestone islands"),
    },
    {
      location: "Halong Bay → Hanoi",
      title: "Sunrise on the bay and farewell in Hanoi",
      description: "Start with Tai Chi on deck and have brunch before leaving the cruise. Back in Hanoi, visit Hoan Kiem Lake and Train Street, then join the group for a farewell gala dinner.",
      note: "Farewell dinner · Overnight in Hanoi",
      photo: photo("vietnam-halong-morning", "Morning light and a boat among the islands of Halong Bay"),
    },
    {
      location: "Hanoi → Noi Bai International Airport",
      title: "Breakfast and departure",
      description: "Have breakfast in Hanoi and take your transfer to Noi Bai International Airport for your onward flight.",
      note: "Breakfast and airport transfer included.",
      photo: photo("vietnam-day-9", "A hotel tower in Hanoi"),
    },
  ],
} satisfies Record<string, ItineraryDay[]>;

const dayFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

export function buildTripJourney(itinerary: ItineraryDay[], startDate: string): TripDay[] {
  const start = new Date(startDate);
  return itinerary.map(({ title, location, ...detail }, index) => {
    const date = new Date(start);
    date.setUTCDate(date.getUTCDate() + index);
    return {
      day: index + 1,
      date: dayFormat.format(date),
      title,
      location,
      image: detail.photo.src,
      side: index % 2 === 0 ? "left" : "right",
      bullets: [],
      detail,
    };
  });
}
