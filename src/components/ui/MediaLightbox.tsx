"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { WorkPhoto, WorkVideo } from "@/data/work";

export type MediaItem =
  | ({ kind: "photo" } & WorkPhoto)
  | ({ kind: "video" } & WorkVideo);

interface MediaLightboxProps {
  items: MediaItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (next: number) => void;
  label: string;
}

// Plain <video src> and poster attributes need encoded paths; next/image encodes its own.
const enc = (p: string) => encodeURI(p);

/** Caption-first viewer shared by every gallery on the site. */
export default function MediaLightbox({
  items,
  index,
  onClose,
  onNavigate,
  label,
}: MediaLightboxProps) {
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const count = items.length;
  const open = index !== null && index >= 0 && index < count;

  const go = useCallback(
    (dir: number) => {
      if (index === null || count === 0) return;
      onNavigate((index + dir + count) % count);
    },
    [index, count, onNavigate]
  );

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => dialogRef.current?.focus(), 0);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowLeft" && count > 1) {
        e.preventDefault();
        go(-1);
        return;
      }
      if (e.key === "ArrowRight" && count > 1) {
        e.preventDefault();
        go(1);
        return;
      }
      if (e.key === "Tab") {
        const root = dialogRef.current;
        if (!root) return;
        const focusable = root.querySelectorAll<HTMLElement>(
          'button, a[href], video, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const activeEl = document.activeElement;
        if (e.shiftKey && (activeEl === first || activeEl === root)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && activeEl === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      restoreFocusRef.current?.focus?.();
    };
  }, [open, count, go, onClose]);

  const current = open ? items[index] : null;

  return (
    <AnimatePresence>
      {current && (
        <motion.div
          ref={dialogRef}
          className="orj-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${label} — media viewer`}
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
        >
          <div className="orj-lightbox-head">
            <div>
              <div className="orj-lightbox-title">{label}</div>
              <div className="orj-lightbox-cat">
                {current.kind === "video" ? "Video · " : ""}
                {(index ?? 0) + 1} of {count}
              </div>
            </div>
            <button className="orj-lb-btn" onClick={onClose} aria-label="Close viewer">
              <X size={20} />
            </button>
          </div>

          <div className="orj-lightbox-stage">
            {count > 1 && (
              <button
                className="orj-lb-btn orj-lb-nav prev"
                onClick={() => go(-1)}
                aria-label="Previous"
              >
                <ChevronLeft size={22} />
              </button>
            )}

            <div className="orj-lightbox-media">
              {current.kind === "photo" ? (
                <Image
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  priority
                  className="orj-lightbox-img"
                  sizes="(max-width: 900px) 100vw, 900px"
                />
              ) : (
                <video key={current.src} controls preload="metadata" playsInline poster={enc(current.poster)}>
                  <source src={enc(current.src)} />
                  Your browser cannot play this video.
                </video>
              )}
            </div>

            {count > 1 && (
              <button
                className="orj-lb-btn orj-lb-nav next"
                onClick={() => go(1)}
                aria-label="Next"
              >
                <ChevronRight size={22} />
              </button>
            )}
          </div>

          <p className="orj-lightbox-caption">{current.caption}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
