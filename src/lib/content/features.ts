export type FeatureIconKey =
  | "location"
  | "bed"
  | "wifi"
  | "breakfast"
  | "pickup"
  | "support"
  | "family"
  | "checkin";

export type Feature = {
  icon: FeatureIconKey;
  title: string;
  description: string;
};

export const features: Feature[] = [
  {
    icon: "location",
    title: "Prime Location",
    description: "Steps from Al Haram, minutes from the Pyramids and the Grand Egyptian Museum.",
  },
  {
    icon: "bed",
    title: "Comfortable Rooms",
    description: "Hand-finished wood interiors, plush linens, and a view in every category.",
  },
  {
    icon: "wifi",
    title: "Free WiFi",
    description: "Fast, complimentary WiFi throughout the inn, in every room and at reception.",
  },
  {
    icon: "breakfast",
    title: "Breakfast With A View",
    description: "Fresh ful, fruit, cheese and bread, served in your room with the pyramids on the horizon.",
  },
  {
    icon: "pickup",
    title: "Airport Pickup",
    description: "Tell us your flight, and we'll have a car waiting at Cairo International.",
  },
  {
    icon: "support",
    title: "24/7 Support",
    description: "Our front desk and WhatsApp line are open around the clock, every day.",
  },
  {
    icon: "family",
    title: "Family Friendly",
    description: "A patient, welcoming team that treats guests of every age like family.",
  },
  {
    icon: "checkin",
    title: "Fast Check-in",
    description: "No queues, no forms to chase, keys in hand within minutes of arrival.",
  },
];
