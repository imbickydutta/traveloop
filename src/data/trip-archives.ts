export interface TripArchivePhoto {
  file: string;
  caption: string;
  alt: string;
  position?: string;
}

export const tripArchives: Partial<Record<string, TripArchivePhoto[]>> = {
  "bali-vibes": [
    { file: "bali-temple", caption: "Bali temple trails", alt: "Travellers posing in front of Balinese temple pavilions" },
    { file: "bali-swing", caption: "Bali Swing", alt: "Travellers on a swing above tropical greenery" },
    { file: "bali-water-sports", caption: "A day on the water", alt: "Travellers wearing life jackets on the beach before water sports" },
    { file: "bali-nusa-penida", caption: "Exploring Nusa Penida", alt: "Travellers together by an island cliff" },
    { file: "bali-kecak", caption: "Kecak after dark", alt: "Kecak performers in an open-air amphitheatre at dusk", position: "50% 63%" },
    { file: "bali-dinner", caption: "Dinner together", alt: "Travellers around a long outdoor dinner table" },
  ],
  "kenya-safari": [
    { file: "kenya-giraffe-centre", caption: "Nairobi Giraffe Centre", alt: "Travellers posing at the Giraffe Centre entrance" },
    { file: "kenya-safari-vehicles", caption: "Getting ready for safari", alt: "Safari vehicles lined up before departure" },
    { file: "kenya-camp-dinner", caption: "Dinner at camp", alt: "Travellers sharing a meal at a long table at camp" },
    { file: "kenya-amboseli-gate", caption: "Amboseli’s Kimana Gate", alt: "Safari vehicles and travellers at the Amboseli National Park gate" },
    { file: "kenya-nakuru-gate", caption: "Lake Nakuru National Park", alt: "Travellers gathered beneath the Lanet Gate sign" },
    { file: "kenya-mara-plains", caption: "The Masai Mara plains", alt: "Travellers posing together on the open savannah", position: "50% 70%" },
  ],
  vietnam: [
    { file: "vietnam-golden-bridge", caption: "Together on the Golden Bridge", alt: "Travellers posing together on the Golden Bridge at Ba Na Hills" },
    { file: "vietnam-cam-thanh", caption: "Cam Thanh basket boats", alt: "Travellers riding a colourful round basket boat" },
    { file: "vietnam-hoi-an", caption: "Hoi An by night", alt: "Travellers gathered in front of an illuminated arch in Hoi An" },
    { file: "vietnam-cable-car", caption: "Ba Na Hills cable car", alt: "Travellers inside a cable car above the mountains" },
    { file: "vietnam-halong-kayaking", caption: "Kayaking in Halong Bay", alt: "Travellers with paddles in kayaks on Halong Bay" },
    { file: "vietnam-halong-dining", caption: "A meal on the cruise", alt: "Travellers sharing a meal on the Halong Bay cruise" },
  ],
};
