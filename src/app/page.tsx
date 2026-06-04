import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { VisionSection } from "@/components/sections/VisionSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ObjectivesSection } from "@/components/sections/ObjectivesSection";
import { ValuesSection } from "@/components/sections/ValuesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col">
        <HeroSection />
        <VisionSection />
        <ServicesSection />
        <ObjectivesSection />
        <ValuesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
