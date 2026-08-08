"use client";

import { usePathname } from "next/navigation";
import { COMPANY } from "@/config/company";
import { WhatsAppIcon } from "@/components/ui/Icons";

/**
 * One floating WhatsApp button on the primary number, sticky on every page.
 * Hidden on /contact, where it would sit over the form's submit button and
 * repeat the contact actions already on the page.
 */
export default function WhatsAppFloat() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <a
      className="fab"
      href={`https://wa.me/${COMPANY.phone1WA}?text=${COMPANY.enquiryMsg}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon />
      <span className="fab-label" aria-hidden="true">
        Chat with us
      </span>
    </a>
  );
}
