// TODO: replace with the real production domain once the site is deployed
// (used for canonical URLs, sitemap, robots.txt, structured data, and absolute OG image URLs)
export const siteUrl = "https://skylinepyramidsgemview.com";

export const site = {
  name: "Skyline Pyramids & GEM View",
  shortName: "Skyline",
  tagline: "Wake Up to the Pyramids",
  description:
    "A boutique inn in Al Haram, Giza, where every window frames the Great Pyramids and the Grand Egyptian Museum.",
  address: "12 Ibrahim Khattab, Kafr Nassar, Al Haram, Giza Governorate 12511",
  geo: { latitude: 29.993587, longitude: 31.131662 },
  phone: "+20 111 923 0492",
  phoneHref: "tel:+201119230492",
  whatsappNumber: "201119230492",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=" +
    encodeURIComponent(
      "12 Ibrahim Khattab, Kafr Nassar, Al Haram, Giza Governorate 12511"
    ) +
    "&output=embed",
  mapsLinkHref:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "12 Ibrahim Khattab, Kafr Nassar, Al Haram, Giza Governorate 12511"
    ),
} as const;

export function whatsappHref(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsappMessage =
  "Hello! I would like to book a room at Skyline Pyramids & GEM View. Can you please share availability and pricing?";

export const navLinks = [
  { label: "Rooms", href: "#rooms" },
  { label: "Gallery", href: "#gallery" },
  { label: "Amenities", href: "#amenities" },
  { label: "Nearby", href: "#attractions" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const socialLinks = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "TripAdvisor", href: "https://tripadvisor.com" },
] as const;
