import { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import ResponseBand from "@/components/ui/ResponseBand";
import ServiceGroups from "@/components/services/ServiceGroups";
import WorkGallery from "@/components/work/WorkGallery";
import CTASection from "@/components/home/CTASection";
import { serviceCount, serviceGroups } from "@/data/services";
import { workSets, featuredSetId } from "@/data/work";

export const metadata: Metadata = {
  title: "Services — Electrical, Plumbing, AC, Automation & Installation in Dubai",
  description: `All ${serviceCount} services from ORJ Technical Services in Dubai — electrical and power, plumbing and drainage, air conditioning, smart home automation, CCTV and access, specialist equipment installation, ceilings and fit-out, maintenance contracts.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we offer"
        title="Our services"
        lede={`${serviceCount} services across ${serviceGroups.length} trades — for villas, offices, retail and industrial sites across Dubai and the UAE.`}
      />
      <ResponseBand />
      <ServiceGroups />
      <WorkGallery
        sets={workSets.filter((s) => s.id === featuredSetId)}
        heading={{
          eyebrow: "Engineering & installation",
          title: "Chambers and specialist equipment, installed properly",
          sub: "Imported equipment often lands on site with no installation team behind it. We take it from crate to commissioned — assembly, power, controls, testing and handover.",
        }}
        moreLink
      />
      <CTASection />
    </>
  );
}
