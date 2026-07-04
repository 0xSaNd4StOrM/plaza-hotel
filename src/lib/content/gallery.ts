export type GalleryImage = {
  src: string;
  alt: string;
  span: "tall" | "wide" | "normal";
};

export const gallery: GalleryImage[] = [
  { src: "/images/gallery-01.jpg", alt: "Bedroom with rose petal turndown and a pyramid view window", span: "tall" },
  { src: "/images/gallery-02.jpg", alt: "Room window looking directly onto the Pyramids of Giza", span: "normal" },
  { src: "/images/gallery-03.jpg", alt: "In-room jacuzzi beside floor-to-ceiling windows", span: "wide" },
  { src: "/images/gallery-04.jpg", alt: "Freestanding bathtub facing the museum-view window", span: "normal" },
  { src: "/images/gallery-05.jpg", alt: "View of the Pyramids and Grand Egyptian Museum from a guest room", span: "tall" },
  { src: "/images/gallery-06.jpg", alt: "Marble en-suite bathroom detail", span: "normal" },
  { src: "/images/gallery-07.jpg", alt: "Fresh fruit platter served in-room", span: "normal" },
  { src: "/images/gallery-08.jpg", alt: "Traditional Egyptian breakfast spread with bread and ful medames", span: "wide" },
  { src: "/images/gallery-09.jpg", alt: "Corridor with gold Pyramids and camel line-art wall decor", span: "normal" },
  { src: "/images/gallery-10.jpg", alt: "Nefertiti line-art wall decor in the guest corridor", span: "tall" },
  { src: "/images/gallery-11.jpg", alt: "Cozy reception lounge with Egyptian tour posters", span: "normal" },
  { src: "/images/gallery-12.jpg", alt: "Folded bathrobe detail in a guest room", span: "normal" },
  { src: "/images/gallery-13.jpg", alt: "Classic double room with wood-panelled headboard", span: "wide" },
  { src: "/images/gallery-14.jpg", alt: "Freestanding tub suite with desert view at dusk", span: "normal" },
];
