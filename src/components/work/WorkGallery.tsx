"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import MediaLightbox, { type MediaItem } from "@/components/ui/MediaLightbox";
import { workSets, workCategories, type WorkSet } from "@/data/work";
import { CheckIcon, DoubleRule, PlayIcon } from "@/components/ui/Icons";

type Heading = { eyebrow: string; title: string; sub?: string };

const mediaOf = (set: WorkSet): MediaItem[] => [
  ...set.photos.map((p) => ({ kind: "photo" as const, ...p })),
  ...set.videos.map((v) => ({ kind: "video" as const, ...v })),
];

/**
 * Recent work. Photos, captions and scope all come from src/data/work.ts —
 * nothing here needs editing to add or reword a photo.
 */
export default function WorkGallery({
  sets = workSets,
  heading,
  filters = false,
  moreLink = false,
  tinted = false,
}: {
  sets?: WorkSet[];
  heading?: Heading;
  filters?: boolean;
  moreLink?: boolean;
  tinted?: boolean;
}) {
  const [category, setCategory] = useState("All");
  const [openSet, setOpenSet] = useState<string | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  const shown = useMemo(
    () => (category === "All" ? sets : sets.filter((s) => s.category === category)),
    [sets, category]
  );

  const active = sets.find((s) => s.id === openSet) ?? null;
  const activeMedia = active ? mediaOf(active) : [];

  return (
    <section className={tinted ? "sect tinted" : "sect"} id="work">
      <div className="wrap">
        {heading && (
          <div className="s-head center">
            <span className="s-eyebrow">{heading.eyebrow}</span>
            <h2 className="s-title">{heading.title}</h2>
            <DoubleRule center />
            {heading.sub && <p className="s-sub">{heading.sub}</p>}
          </div>
        )}

        {filters && workCategories.length > 2 && (
          <div className="filter-row" role="group" aria-label="Filter work by type">
            {workCategories.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip-btn${category === c ? " active" : ""}`}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {shown.map((set) => {
          const media = mediaOf(set);
          return (
            <article className="install" key={set.id}>
              <div className="install-copy">
                <span className="install-badge">{set.category}</span>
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
                <p className="install-count">
                  {set.photos.length} photos
                  {set.videos.length > 0 && ` · ${set.videos.length} videos`}
                </p>
              </div>

              <div className="install-grid">
                {media.map((m, i) => (
                  <button
                    type="button"
                    className="install-tile"
                    key={m.src}
                    onClick={() => {
                      setOpenSet(set.id);
                      setIndex(i);
                    }}
                    // The visible caption leads the accessible name, so the name
                    // still matches what a speech-input user reads on screen.
                    aria-label={`${m.caption} Open ${m.kind} ${i + 1} of ${media.length}.`}
                  >
                    <span className="install-shot">
                      {m.kind === "photo" ? (
                        <Image
                          src={m.src}
                          alt={m.alt}
                          width={m.width}
                          height={m.height}
                          loading="lazy"
                          sizes="(max-width: 640px) 45vw, (max-width: 980px) 30vw, 20vw"
                        />
                      ) : (
                        <>
                          <Image
                            src={m.poster}
                            alt={m.alt}
                            width={1400}
                            height={1050}
                            loading="lazy"
                            sizes="(max-width: 640px) 45vw, (max-width: 980px) 30vw, 20vw"
                          />
                          <span className="install-play" aria-hidden="true">
                            <PlayIcon />
                          </span>
                        </>
                      )}
                    </span>
                    <span className="install-cap">{m.caption}</span>
                  </button>
                ))}
              </div>
            </article>
          );
        })}

        {moreLink && (
          <div style={{ display: "flex", justifyContent: "center", marginTop: 40 }}>
            <Link className="btn btn-call" href="/portfolio">
              See all recent work
            </Link>
          </div>
        )}
      </div>

      <MediaLightbox
        items={activeMedia}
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
