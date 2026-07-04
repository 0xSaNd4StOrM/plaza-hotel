import { amenities } from "@/lib/content/amenities";
import { site, siteUrl } from "@/lib/content/site";

const image = [
  "/images/hero-room-view.jpg",
  "/images/room-pyramid-view.jpg",
  "/images/room-museum-tub.jpg",
  "/images/room-jacuzzi-suite.jpg",
  "/images/about-corridor-art.jpg",
  "/images/gallery-07.jpg",
].map((path) => `${siteUrl}${path}`);

const lodgingBusiness = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: site.name,
  description:
    "A boutique hotel in Al Haram, Giza, with rooms looking directly onto the Great Pyramids of Giza and the Grand Egyptian Museum.",
  url: siteUrl,
  telephone: `+${site.whatsappNumber}`,
  image,
  address: {
    "@type": "PostalAddress",
    streetAddress: "12 Ibrahim Khattab, Kafr Nassar",
    addressLocality: "Al Haram",
    addressRegion: "Giza Governorate",
    postalCode: "12511",
    addressCountry: "EG",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.latitude,
    longitude: site.geo.longitude,
  },
  hasMap: site.mapsLinkHref,
  checkinTime: "14:00",
  checkoutTime: "12:00",
  amenityFeature: amenities.map((amenity) => ({
    "@type": "LocationFeatureSpecification",
    name: amenity.label,
    value: true,
  })),
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingBusiness) }}
    />
  );
}
