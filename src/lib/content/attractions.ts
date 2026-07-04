export type Attraction = {
  name: string;
  description: string;
  distance: string;
  time: string;
};

export const attractions: Attraction[] = [
  {
    name: "Great Pyramids of Giza",
    description: "The last standing wonder of the ancient world, visible from our upper-floor rooms.",
    distance: "1.5 km",
    time: "5 min drive",
  },
  {
    name: "The Great Sphinx",
    description: "The guardian of the plateau, carved from a single limestone outcrop.",
    distance: "1.8 km",
    time: "6 min drive",
  },
  {
    name: "Grand Egyptian Museum",
    description: "The world's largest archaeology museum, home to the full Tutankhamun collection.",
    distance: "2 km",
    time: "7 min drive",
  },
  {
    name: "Solar Boat Museum",
    description: "A 4,600-year-old funerary vessel, excavated beside the Pyramid of Khufu.",
    distance: "2.1 km",
    time: "8 min drive",
  },
  {
    name: "Khan el-Khalili Bazaar",
    description: "Cairo's historic souq, with lantern-lit alleys of spice, silver, and mint tea.",
    distance: "18 km",
    time: "40 min drive",
  },
  {
    name: "Saqqara Necropolis",
    description: "Home to the Step Pyramid of Djoser, the oldest large stone structure on earth.",
    distance: "25 km",
    time: "40 min drive",
  },
];
