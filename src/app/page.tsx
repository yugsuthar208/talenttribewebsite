import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ProcessSection from "@/components/home/ProcessSection";
import TechStackSection from "@/components/home/TechStackSection";
import PortfolioPreview from "@/components/home/PortfolioPreview";
import ContactCta from "@/components/home/ContactCta";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUs />
      <ProcessSection />
      <TechStackSection />
      <PortfolioPreview />
      <ContactCta />
    </>
  );
}
