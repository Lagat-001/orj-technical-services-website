import { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import ResponseBand from "@/components/ui/ResponseBand";
import AboutContent from "@/components/about/AboutContent";
import CTASection from "@/components/home/CTASection";
import { COMPANY } from "@/config/company";

export const metadata: Metadata = {
  title: "About — Licensed Technical Services Company in Deira, Dubai",
  description: `ORJ Technical Services L.L.C, trade licence ${COMPANY.tradeLicense}, Deira, Dubai. Electrical, plumbing, air conditioning, automation and specialist equipment installation across the UAE.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Our company"
        lede="A Dubai-based team delivering technical services with professionalism and care."
      />
      <ResponseBand />
      <AboutContent />
      <CTASection />
    </>
  );
}
