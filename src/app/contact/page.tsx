import { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import ResponseBand from "@/components/ui/ResponseBand";
import ContactContent from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact — Call or WhatsApp ORJ Technical Services, Dubai",
  description:
    "Call or WhatsApp ORJ Technical Services in Dubai on +971 50 574 0814 or +971 50 768 2711, or email info@orjtechnicalservices.com. We answer in under one hour, 24/7.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Reach us"
        title="Contact us"
        lede="Tell us what you need. Both numbers below are live — call or WhatsApp, whichever is easier."
      />
      <ResponseBand />
      <ContactContent />
    </>
  );
}
