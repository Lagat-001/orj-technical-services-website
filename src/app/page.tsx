import HeroSection from "@/components/home/HeroSection";
import ResponseBand from "@/components/ui/ResponseBand";
import ServicesPreview from "@/components/home/ServicesPreview";
import WorkGallery from "@/components/work/WorkGallery";
import FactsBand from "@/components/home/FactsBand";
import AboutPreview from "@/components/home/AboutPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CTASection from "@/components/home/CTASection";
import { workSets, featuredSetId } from "@/data/work";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ResponseBand />
      <ServicesPreview />
      <WorkGallery
        sets={workSets.filter((s) => s.id === featuredSetId)}
        heading={{
          eyebrow: "Engineering & installation",
          title: "Chambers and specialist equipment, installed properly",
          sub: "Imported equipment often lands on site with no installation team behind it. We take it from crate to commissioned — assembly, power, controls, testing and handover.",
        }}
        moreLink
      />
      <FactsBand />
      <AboutPreview />
      <WhyChooseUs />
      <CTASection />
    </>
  );
}
