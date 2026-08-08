import { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import ResponseBand from "@/components/ui/ResponseBand";
import ServiceGroups from "@/components/services/ServiceGroups";
import InstallationGallery from "@/components/installations/InstallationGallery";
import CTASection from "@/components/home/CTASection";
import { serviceCount, serviceGroups } from "@/data/services";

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
      <InstallationGallery />
      <CTASection />
    </>
  );
}
