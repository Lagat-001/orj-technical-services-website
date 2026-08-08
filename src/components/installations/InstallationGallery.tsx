"use client";

import { useState } from "react";
import Image from "next/image";
import PhotoLightbox from "@/components/ui/PhotoLightbox";
import { installationSets } from "@/data/installations";
import { CheckIcon, DoubleRule, ChamberIcon } from "@/components/ui/Icons";

/**
 * Recent installation work. Images and captions come from
 * src/data/installations.ts — nothing here needs editing to add a photo.
 */
export default function InstallationGallery({ heading = true }: { heading?: boolean }) {
  const [openSet, setOpenSet] = useState<string | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  const active = installationSets.find((s) => s.id === openSet) ?? null;

  return (
    <section className="sect" id="installations">
      <div className="wrap">
        {heading && (
          <div className="s-head center">
            <span className="s-eyebrow">Engineering &amp; installation</span>
            <h2 className="s-title">Chambers and specialist equipment, installed properly</h2>
            <DoubleRule center />
            <p className="s-sub">
              Imported equipment often lands on site with no installation team behind it. We take it
              from crate to commissioned — assembly, power, controls, testing and handover.
            </p>
          </div>
        )}

        {installationSets.map((set) => (
          <article className="install" key={set.id}>
            <div className="install-copy">
              <span className="install-badge">
                <ChamberIcon />
                {set.category}
              </span>
              <h3 className="install-title">{set.title}</h3>
              <p className="install-summary">{set.summary}</p>
              <ul className="ticks install-scope">
                {set.scope.map((point) => (
                  <li key={point}>
                    <CheckIcon />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="install-grid">
              {set.images.map((img, i) => (
                <button
                  type="button"
                  className="install-tile"
                  key={img.src}
                  onClick={() => {
                    setOpenSet(set.id);
                    setIndex(i);
                  }}
                  aria-label={`Open photo ${i + 1} of ${set.images.length} — ${img.alt}`}
                >
                  <span className="install-shot">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      loading="lazy"
                      sizes="(max-width: 640px) 45vw, (max-width: 980px) 30vw, 20vw"
                    />
                  </span>
                  <span className="install-cap">{img.caption}</span>
                </button>
              ))}
            </div>
          </article>
        ))}
      </div>

      <PhotoLightbox
        images={active?.images ?? []}
        index={active ? index : null}
        label={active?.title ?? ""}
        onClose={() => {
          setIndex(null);
          setOpenSet(null);
        }}
        onNavigate={setIndex}
      />
    </section>
  );
}
