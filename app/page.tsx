import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Ideals from "@/components/sections/Ideals";
import JoinCta from "@/components/sections/JoinCta";
import Manifesto from "@/components/sections/Manifesto";
import Navigation from "@/components/sections/Navigation";
import Vision from "@/components/sections/Vision";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Vision />
        <Manifesto />
        <Ideals />
        <JoinCta />
      </main>
      <Footer />
    </>
  );
}
