import { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import ResponseBand from "@/components/ui/ResponseBand";
import InstallationGallery from "@/components/installations/InstallationGallery";
import ProjectsGallery from "@/components/portfolio/ProjectsGallery";
import CTASection from "@/components/home/CTASection";
import { DoubleRule } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Recent Work — Installation & Maintenance Projects in Dubai",
  description:
    "Recent installation and maintenance work by ORJ Technical Services in Dubai — specialist equipment and therapy chamber installation, AC, electrical, plumbing and fit-out.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Projects across Dubai"
        lede="A selection of completed work across Dubai and the UAE. Every photograph is cropped to the work itself — we never publish anything that identifies a client or a property."
      />
      <ResponseBand />

      <InstallationGallery />

      <section className="sect tinted">
        <div className="wrap">
          <div className="s-head center">
            <span className="s-eyebrow">More work</span>
            <h2 className="s-title">Recent site photography</h2>
            <DoubleRule center />
          </div>
        </div>
        <ProjectsGallery bare />
      </section>

      <CTASection />
    </>
  );
}
