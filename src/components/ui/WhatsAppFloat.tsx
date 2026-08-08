"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { COMPANY } from "@/config/company";
import { WhatsAppIcon } from "@/components/ui/Icons";

/**
 * One floating WhatsApp button on the primary number, sticky on every page.
 *
 * It appears only once the hero is scrolled past, so it never sits on top of
 * the hero's own call-to-action, and it is left out of /contact entirely,
 * where it would cover the form's submit button.
 */
export default function WhatsAppFloat() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Step aside once the footer's own call and WhatsApp buttons are on screen.
  useEffect(() => {
    const footer = document.querySelector("footer.site-footer");
    if (!footer) return;
    const io = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting), {
      rootMargin: "0px 0px -20% 0px",
    });
    io.observe(footer);
    return () => io.disconnect();
  }, [pathname]);

  if (pathname === "/contact" || !scrolled || atFooter) return null;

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
