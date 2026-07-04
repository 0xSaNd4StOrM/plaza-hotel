export type Testimonial = {
  name: string;
  initials: string;
  origin: string;
  stayType: string;
  rating: number;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Amira S.",
    initials: "AS",
    origin: "Dubai, UAE",
    stayType: "Honeymoon Stay",
    rating: 5,
    quote:
      "We watched the sun rise over the Pyramids from bed. The rose petals were a beautiful touch, and it made for the best two nights of our trip.",
  },
  {
    name: "James T.",
    initials: "JT",
    origin: "London, UK",
    stayType: "Solo Traveller",
    rating: 5,
    quote:
      "Didn't expect a view like this for the price. The team arranged my airport pickup and a sunrise camel tour without me having to lift a finger.",
  },
  {
    name: "Laura M.",
    initials: "LM",
    origin: "Madrid, Spain",
    stayType: "Family Trip",
    rating: 5,
    quote:
      "Breakfast in our room with the Pyramids right in front of us. My kids still talk about it, and the room was spotless with genuinely warm staff.",
  },
  {
    name: "Youssef K.",
    initials: "YK",
    origin: "Riyadh, KSA",
    stayType: "Business Stopover",
    rating: 4,
    quote:
      "Quiet, comfortable, and five minutes from the plateau. WhatsApp booking was instant and check-in took less time than the elevator ride.",
  },
  {
    name: "Chloe B.",
    initials: "CB",
    origin: "Toronto, Canada",
    stayType: "Couple's Getaway",
    rating: 5,
    quote:
      "Our room faced the Grand Egyptian Museum, and we spent an evening just by the window watching the museum glass catch the sunset light.",
  },
];
