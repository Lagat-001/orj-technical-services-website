import Link from "next/link";
import { serviceGroups, serviceCount } from "@/data/services";
import { groupIcons, DoubleRule } from "@/components/ui/Icons";

/**
 * The eight service groups, linked through to the full catalogue on /services.
 * Content comes from src/data/services.ts so home and /services never drift.
 */
export default function ServicesPreview() {
  return (
    <section className="sect tinted" id="services">
      <div className="wrap">
        <div className="s-head center">
          <span className="s-eyebrow">What we do</span>
          <h2 className="s-title">Eight trades, one licensed team</h2>
          <DoubleRule center />
          <p className="s-sub">
            Power, water, air, automation and finishes. One point of contact from the first visit to
            the final test.
          </p>
        </div>

        <div className="svc-grid">
          {serviceGroups.map((g) => {
            const Icon = groupIcons[g.icon];
            return (
              <Link className="svc" href={`/services#${g.id}`} key={g.id}>
                <span className="ic">{Icon && <Icon />}</span>
                <h3>{g.title}</h3>
                <p>{g.services.map((s) => s.name).join(" · ")}</p>
                <span className="svc-more">
                  {g.services.length} {g.services.length === 1 ? "service" : "services"}
                </span>
              </Link>
            );
          })}
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginTop: 36 }}>
          <Link className="btn btn-call" href="/services">
            See all {serviceCount} services
          </Link>
        </div>
      </div>
    </section>
  );
}
