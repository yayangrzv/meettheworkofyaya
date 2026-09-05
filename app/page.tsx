import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Works from "@/components/Works";
import About from "@/components/About";
import Explorations from "@/components/Explorations";
import Writing from "@/components/Writing";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <Works />
      <About />
      <Explorations />
      <Writing />
      <Contact />
    </main>
  );
}
