import { serviceGroups, servicesClosing, serviceCount } from "@/data/services";
import { groupIcons, DoubleRule, WhatsAppIcon } from "@/components/ui/Icons";
import { COMPANY } from "@/config/company";

/**
 * Full service catalogue: eight groups, twenty-six services.
 * Every service is rendered in the markup — no disclosure to open, so the
 * content stays keyboard reachable, printable and crawlable.
 */
export default function ServiceGroups() {
  return (
    <section className="sect tinted" id="services">
      <div className="wrap">
        <div className="s-head center">
          <span className="s-eyebrow">What we do</span>
          <h2 className="s-title">
            {serviceCount} services, {serviceGroups.length} trades, one licensed team
          </h2>
          <DoubleRule center />
          <p className="s-sub">
            Power, water, air, automation and finishes — quoted in plain language and delivered by
            people who do the work themselves.
          </p>
        </div>

        {/* Jump links — a keyboard-friendly index of the groups below. */}
        <nav className="group-nav" aria-label="Service groups">
          {serviceGroups.map((g) => {
            const Icon = groupIcons[g.icon];
            return (
              <a className="group-chip" href={`#${g.id}`} key={g.id}>
                {Icon && <Icon />}
                {g.title}
                <span className="group-chip-n">{g.services.length}</span>
              </a>
            );
          })}
        </nav>

        <div className="groups">
          {serviceGroups.map((g) => {
            const Icon = groupIcons[g.icon];
            return (
              <section className="group" id={g.id} key={g.id} aria-labelledby={`${g.id}-h`}>
                <header className="group-head">
                  <span className="group-ic" aria-hidden="true">
                    {Icon && <Icon />}
                  </span>
                  <div>
                    <h3 className="group-title" id={`${g.id}-h`}>
                      {g.title}
                    </h3>
                    <span className="group-count">
                      {g.services.length} {g.services.length === 1 ? "service" : "services"}
                    </span>
                  </div>
                </header>

                <div className="svc-list">
                  {g.services.map((s) => (
                    <article className="svc-item" key={s.name}>
                      <h4>{s.name}</h4>
                      <p>{s.description}</p>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div className="services-closing">
          <p className="closing-lead">{servicesClosing.lead}</p>
          <p className="closing-body">{servicesClosing.body}</p>
          <a
            className="btn btn-wa"
            href={`https://wa.me/${COMPANY.phone1WA}?text=${COMPANY.enquiryMsg}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Ask us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
