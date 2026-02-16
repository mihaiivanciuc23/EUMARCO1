import CinematicHero from "@/components/sections/CinematicHero";
import Trust from "@/components/sections/Trust";
import WhyUs from "@/components/sections/WhyUs";
import Process from "@/components/sections/Process";
import VerificationProcess from "@/components/sections/VerificationProcess";
import Anonymity from "@/components/sections/Anonymity";
import PlatformRole from "@/components/sections/PlatformRole";

export default function Home() {
  return (
    <main className="relative">
      <CinematicHero />
      <Trust />
      <PlatformRole />
      <WhyUs />
      <VerificationProcess />
      <Anonymity />
      <Process />
    </main>
  );
}
