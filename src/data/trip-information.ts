interface InformationItem {
  title: string;
  body: string;
  link?: { label: string; href: string };
}

interface TripInformation {
  cancellation: {
    beforeDeparture: string;
    windows: [timing: string, balance: string][];
    request: string;
    email?: string;
  };
  terms: InformationItem[];
  travel: InformationItem[];
  booking: string;
}

const email = "bideshandbeyond@gmail.com";
const noRefund: [string, string] = ["Less than 30 days, including no-shows", "No refund."];
const fees = { title: "Processing and conversion fees", body: "Applicable transaction, currency conversion and payment processing fees are deducted from eligible refunds." };
const refundTiming = { title: "Refund timeline", body: "Approved refunds are processed within 14–21 working days, subject to banking and payment processing times." };
const forceMajeure = { title: "Disruptions beyond our control", body: "No refund applies if the tour is disrupted by natural disasters, extreme weather, government orders, civil unrest, airline disruptions, pandemics or other events beyond our control." };
const itineraryChanges = { title: "Itinerary changes", body: "Bidesh & Beyond may change, replace or omit parts of the itinerary for safety or operational reasons without liability." };

export const tripInformation: Record<string, TripInformation> = {
  "kenya-safari": {
    cancellation: {
      beforeDeparture: "Confirm the policy and applicable supplier terms when booking. Cancellation takes effect when we receive your written request.",
      windows: [
        ["45 days or more", "No payment due if the balance is unpaid and has yet to fall due."],
        ["30–44 days", "50% of the USD balance paid is refundable, less applicable fees."],
        noRefund,
      ],
      request: "Email your written cancellation request to",
      email,
    },
    terms: [
      { title: "Disruptions beyond our control", body: "Any refund or credit depends on supplier recovery and the applicable booking terms." },
      fees,
      { title: "Itinerary changes", body: "Routes, activities or accommodation may change for safety, wildlife or operational reasons." },
      { title: "Refund timeline", body: "Approved refunds are normally processed within 14–21 working days, subject to banking and supplier timelines." },
    ],
    travel: [
      { title: "Kenya eTA and passport", body: "We arrange the eTA as part of your package. Share the required documents with us in advance. Carry your approved eTA, onward travel details and a passport valid for at least six months from arrival with at least one blank page.", link: { label: "Official Kenya eTA requirements", href: "https://etakenya.go.ke/form/apply/how-to-apply" } },
      { title: "Inbound travel health insurance", body: "Eligible visitors must arrange Kenya’s inbound travel health cover separately before travelling. Check the official portal for coverage and exemptions.", link: { label: "Kenya’s official travel insurance portal", href: "https://insurance.ecitizen.go.ke/dashboard/travel/" } },
      { title: "Yellow fever certificate", body: "Travellers returning to India from Kenya should check the yellow fever entry requirements and carry the original valid certificate where required. Arrange and pay for vaccination at an authorised centre. A first certificate becomes valid after 10 days. Ask your doctor about suitability or exemptions before travel.", link: { label: "India’s official yellow fever guidance", href: "https://ihpoe.mohfw.gov.in/vaccination.php" } },
      { title: "Safari safety and sightings", body: "Follow your driver-guide’s instructions, stay in the vehicle unless told it is safe to leave, keep your distance from wildlife and observe park timings. Wildlife sightings and views of Kilimanjaro vary." },
      { title: "Weather and packing", body: "Pack layers for cool early starts, comfortable closed shoes, sun protection and a light rain jacket. Use soft-sided luggage and confirm vehicle luggage limits before departure." },
      { title: "Timing and optional activities", body: "Be ready on time for early game drives and transfers. Drive times are approximate and depend on traffic, weather and park conditions. Optional balloon safaris and other extras require separate arrangements." },
    ],
    booking: "Contact us to confirm availability, payment instructions and your international flight routing before booking. International flights are arranged separately.",
  },
  kazakhstan: {
    cancellation: {
      beforeDeparture: "Cancellation windows are measured from the date we receive your written request to the tour start on 24 January 2027.",
      windows: [
        ["More than 45 days", "Balance is not yet due."],
        ["30–45 days", "50% of the USD balance paid is refundable."],
        noRefund,
      ],
      request: "Email your written cancellation request to",
      email,
    },
    terms: [
      fees,
      { title: "Winter changes", body: "Weather, road and lift conditions can require itinerary changes. Your written booking terms specify any refund or credit that applies." },
      refundTiming,
    ],
    travel: [
      { title: "Accessible sightseeing", body: "The group will use accessible viewpoints and follow local guidance on snow, ice and road conditions. Waterfront visits depend on the weather. Stay off river ice unless access is approved." },
      { title: "Winter itinerary flexibility", body: "Weather, daylight, road access and local operating conditions may change the order of visits or require an alternative. On 28 January, Lower Kolsai Lake, Kaindy Lake or both may be skipped if conditions prevent safe access." },
      { title: "Extreme cold and mosque visits", body: "Pack thermal layers, an insulated coat, a warm hat, gloves and winter boots with good grip, especially for Astana and Burabay. Mosque visits depend on prayer times and require modest dress." },
      { title: "Booking your flights", body: "Talk to our team before booking international flights so we can help you plan your routing and arrival time." },
    ],
    booking: "Contact us to confirm availability and payment instructions before booking.",
  },
  "bali-vibes": {
    cancellation: {
      beforeDeparture: "Cancellation takes effect when we receive your written request.",
      windows: [
        ["More than 45 days", "Balance is not yet due."],
        ["Exactly 45 days", "Contact us to confirm how the balance is handled."],
        ["30–44 days", "50% of the USD balance is refundable, approximately USD 275 if paid in full, before applicable fees."],
        noRefund,
      ],
      request: "Submit a written cancellation request to Bidesh & Beyond. Verbal requests cannot be processed.",
    },
    terms: [forceMajeure, fees, itineraryChanges, refundTiming],
    travel: [
      { title: "Indonesia visa assistance", body: "Indian passport holders may need a visa on arrival. We provide visa assistance. Submit scans of the front and last pages of your passport at least 30 days before departure.", link: { label: "Bali immigration visa information", href: "https://ngurahrai.imigrasi.go.id/layanan-wna/" } },
      { title: "Weather and sea conditions", body: "February is Bali’s wet season. Nusa Penida speedboats depend on sea conditions. Bidesh & Beyond is not liable for sightseeing changes caused by weather, rough seas or government restrictions." },
      { title: "Optional activities", body: "The Bali Swing, Nusa Dua water sports, ATV rides, manta ray snorkelling and spa treatments are optional and paid for separately." },
      { title: "Meeting times and pickups", body: "Arrive at the designated pickup point at the assigned time. The group departs as scheduled. If you miss a pickup, you may need to arrange your own transport at your expense." },
    ],
    booking: "Provide scans of the front and last pages of your passport along with the booking payment. Contact us for submission and payment instructions.",
  },
  vietnam: {
    cancellation: {
      beforeDeparture: "Cancellation windows are based on when we receive your written request.",
      windows: [
        ["45 days or more", "Balance is not yet due."],
        ["30–44 days", "50% of the final payment is refundable. If paid in full, that is the equivalent of USD 435 before applicable fees."],
        noRefund,
      ],
      request: "Email your written cancellation request to",
      email,
    },
    terms: [forceMajeure, fees, itineraryChanges, refundTiming],
    travel: [
      { title: "Travel planning", body: "The trip runs from 2–10 April 2027. Plan your international flights around these dates and follow the trip leader’s instructions for meeting times and sightseeing." },
      { title: "Physical activity", body: "Expect moderate walking at historic sites and bamboo basket boat rides. Kayaking is optional. Pack comfortable, non-slip shoes." },
      { title: "Vietnam visa", body: "Indian passport holders need a visa. We arrange and process it for you. Submit scans of the front and back of your passport at least 30 days before departure.", link: { label: "Vietnam’s official visa portal", href: "https://evisa.gov.vn/" } },
      { title: "Travel insurance", body: "We strongly recommend travel insurance. Natural events, airline delays, political circumstances and other disruptions beyond our control may affect travel plans." },
    ],
    booking: "Provide scans of the front and back of your passport along with the booking payment. Contact us for submission and payment instructions.",
  },
};
