export type AmenityIconKey =
  | "jacuzzi"
  | "ac"
  | "tv"
  | "wifi"
  | "housekeeping"
  | "minibar"
  | "shower"
  | "robe"
  | "fruit"
  | "tours"
  | "transfer"
  | "reception";

export type Amenity = {
  icon: AmenityIconKey;
  label: string;
};

export const amenities: Amenity[] = [
  { icon: "jacuzzi", label: "In-Room Jacuzzi" },
  { icon: "ac", label: "Air Conditioning" },
  { icon: "tv", label: "Smart TV" },
  { icon: "wifi", label: "High-Speed WiFi" },
  { icon: "housekeeping", label: "Daily Housekeeping" },
  { icon: "minibar", label: "Minibar" },
  { icon: "shower", label: "Rainfall Shower" },
  { icon: "robe", label: "Robe & Slippers" },
  { icon: "fruit", label: "Welcome Fruit Plate" },
  { icon: "tours", label: "Pyramids Tour Desk" },
  { icon: "transfer", label: "Airport Transfer" },
  { icon: "reception", label: "24/7 Reception" },
];
