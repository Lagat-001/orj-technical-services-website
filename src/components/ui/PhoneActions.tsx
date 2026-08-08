import { COMPANY } from "@/config/company";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

type Line = {
  role: string;
  display: string;
  wa: string;
  primary: boolean;
};

const lines: Line[] = [
  { role: "Primary", display: COMPANY.phone1Display, wa: COMPANY.phone1WA, primary: true },
  { role: "Secondary", display: COMPANY.phone2Display, wa: COMPANY.phone2WA, primary: false },
];

/**
 * Both live numbers, primary first and visually emphasised, each with its own
 * Call and WhatsApp action so nobody has to retype a number.
 */
export default function PhoneActions({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <ul className={tone === "dark" ? "phone-lines on-dark" : "phone-lines"}>
      {lines.map((l) => (
        <li key={l.wa} className={l.primary ? "phone-line is-primary" : "phone-line"}>
          <div className="phone-line-head">
            <span className="phone-role">{l.role}</span>
            <a className="phone-number" href={`tel:+${l.wa}`}>
              {l.display}
            </a>
          </div>
          <div className="phone-actions">
            <a className="btn btn-call btn-sm" href={`tel:+${l.wa}`}>
              <PhoneIcon />
              Call
            </a>
            <a
              className="btn btn-wa btn-sm"
              href={`https://wa.me/${l.wa}?text=${COMPANY.enquiryMsg}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              WhatsApp
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
