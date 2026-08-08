import Link from "next/link";
import { COMPANY } from "@/config/company";
import { serviceGroups } from "@/data/services";
import PhoneActions from "@/components/ui/PhoneActions";
import ResponseBand from "@/components/ui/ResponseBand";
import { MailIcon, PinIcon, GlobeIcon } from "@/components/ui/Icons";

const pages = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Recent work", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <ResponseBand compact />

      <div className="f-cols">
        <div className="wrap f-cols-in">
          {/* Identity */}
          <div className="f-col f-brand">
            <div className="f-emblem" role="img" aria-label="ORJ emblem" />
            <p className="f-name">ORJ Technical Services L.L.C</p>
            <p className="f-ar-name" lang="ar" dir="rtl">
              {COMPANY.nameArabic}
            </p>
            <p className="f-note">
              Licensed in Dubai · Trade Licence No. {COMPANY.tradeLicense}
            </p>
            <p className="f-meta">
              <PinIcon />
              <span>
                {COMPANY.addressLine1}
                <br />
                {COMPANY.addressLine2}
              </span>
            </p>
          </div>

          {/* Site links */}
          <nav className="f-col" aria-label="Footer">
            <h2 className="f-h">Pages</h2>
            <ul className="f-links">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href}>{p.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Service groups */}
          <div className="f-col">
            <h2 className="f-h">What we do</h2>
            <ul className="f-links">
              {serviceGroups.map((g) => (
                <li key={g.id}>
                  <Link href={`/services#${g.id}`}>{g.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact — both numbers, each with its own Call and WhatsApp action */}
          <div className="f-col f-contact">
            <h2 className="f-h">Talk to us</h2>
            <PhoneActions tone="dark" />
            <p className="f-meta">
              <MailIcon />
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </p>
            <p className="f-meta">
              <GlobeIcon />
              <a href={`https://${COMPANY.website}`}>{COMPANY.website}</a>
            </p>
          </div>
        </div>
      </div>

      <div className="f-accent" aria-hidden="true" />
      <div className="f-bottom">
        <div className="wrap">
          © {new Date().getFullYear()} {COMPANY.name} · Trade License No. {COMPANY.tradeLicense} ·
          Dubai, United Arab Emirates
        </div>
      </div>
    </footer>
  );
}
