import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import WhoIs from "@/components/sections/WhoIs";
import Stats from "@/components/sections/Stats";
import Expertise from "@/components/sections/Expertise";
import Ventures from "@/components/sections/Ventures";
import Domains from "@/components/sections/Domains";
import GlobalReach from "@/components/sections/GlobalReach";
import Process from "@/components/sections/Process";
import Trust from "@/components/sections/Trust";
import Contact from "@/components/sections/Contact";

export default function Page() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <WhoIs />
      <Expertise />
      <Ventures />
      <Domains />
      <GlobalReach />
      <Process />
      <Trust />
      <Contact />
    </>
  );
}
