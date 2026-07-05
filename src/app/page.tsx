import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Services } from "@/components/sections/Services";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { Industries } from "@/components/sections/Industries";
import { Projects } from "@/components/sections/Projects";
import { Process } from "@/components/sections/Process";
import { GlobalPresence } from "@/components/sections/GlobalPresence";
import { Innovation } from "@/components/sections/Innovation";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <TimelineSection />
      <Industries />
      <Projects />
      <Process />
      <GlobalPresence />
      <Innovation />
      <Contact />
    </>
  );
}
