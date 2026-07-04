export type Room = {
  id: string;
  name: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
};

export const rooms: Room[] = [
  {
    id: "triple-room",
    name: "Triple Room",
    description:
      "A warm, wood-panelled room with three beds and a window looking straight out onto the Giza Plateau.",
    features: ["Pyramids or GEM view", "Sleeps 3", "Marble en-suite", "Free WiFi"],
    image: "/images/room-pyramid-view.jpg",
    imageAlt: "Triple room with a window overlooking the Great Pyramids of Giza",
  },
  {
    id: "double-room",
    name: "Double Room",
    description:
      "A comfortable double room, hand-finished in the same warm wood joinery as the rest of the inn, with a view of the plateau.",
    features: ["Pyramids or GEM view", "Double bed", "Marble en-suite", "Free WiFi"],
    image: "/images/room-museum-tub.jpg",
    imageAlt: "Double room facing a window with a view toward the Giza Plateau",
  },
  {
    id: "twin-room",
    name: "Twin Room",
    description:
      "Two single beds side by side, ideal for friends or family travelling together, with the same view as every room here.",
    features: ["Pyramids or GEM view", "Two single beds", "Marble en-suite", "Free WiFi"],
    image: "/images/room-jacuzzi-suite.jpg",
    imageAlt: "Twin room with floor-to-ceiling windows facing the desert view",
  },
];
