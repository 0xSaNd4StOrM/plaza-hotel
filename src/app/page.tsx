import Hero from "@/components/sections/Hero";
import WhyStay from "@/components/sections/WhyStay";
import Rooms from "@/components/sections/Rooms";
import Gallery from "@/components/sections/Gallery";
import Amenities from "@/components/sections/Amenities";
import Attractions from "@/components/sections/Attractions";
import Reviews from "@/components/sections/Reviews";
import About from "@/components/sections/About";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyStay />
      <Rooms />
      <Gallery />
      <Amenities />
      <Attractions />
      <Reviews />
      <About />
      <Faq />
      <Contact />
      <Footer />
    </>
  );
}
