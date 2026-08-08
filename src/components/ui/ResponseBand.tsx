import { COMPANY } from "@/config/company";
import { ClockIcon, WhatsAppIcon } from "@/components/ui/Icons";

/**
 * Site-wide response commitment. Sits directly beneath the hero so it never
 * pushes the hero call-to-action below the fold, and again inside the footer.
 */
export default function ResponseBand({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "promise compact" : "promise"}>
      <div className="wrap in">
        <span className="promise-ic" aria-hidden="true">
          <ClockIcon />
        </span>
        <p className="promise-text">
          We answer in <b>under one hour</b> — <b>24 hours a day, 7 days a week.</b>
        </p>
        {!compact && (
          <a
            className="btn btn-wa promise-cta"
            href={`https://wa.me/${COMPANY.phone1WA}?text=${COMPANY.enquiryMsg}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Message us now
          </a>
        )}
      </div>
    </div>
  );
}
