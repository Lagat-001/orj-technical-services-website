import { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import ResponseBand from "@/components/ui/ResponseBand";
import WorkGallery from "@/components/work/WorkGallery";
import CTASection from "@/components/home/CTASection";
import { photoCount, workSets } from "@/data/work";

export const metadata: Metadata = {
  title: "Recent Work — Installation, Fit-Out and Tiling Projects in Dubai",
  description:
    "Recent work by ORJ Technical Services in Dubai — specialist equipment and therapy chamber installation, apartment fit-out, wet area waterproofing and large-format tiling.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Recent work across Dubai"
        lede={`${photoCount} photographs from ${workSets.length} recent jobs, each captioned with what was actually done. Every photograph is cropped to the work — we never publish anything that names a client or a property.`}
      />
      <ResponseBand />
      <WorkGallery
        filters
        tinted
        heading={{
          eyebrow: "Recent jobs",
          title: "What we have been building",
          sub: "Pick a type of work to filter, then tap any photo to see it full size with the caption.",
        }}
      />
      <CTASection />
    </>
  );
}
