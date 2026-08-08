import { DoubleRule } from "@/components/ui/Icons";

/** Shared page header so every inner page opens the same way. */
export default function PageHero({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="hero page-hero">
      <div className="wm" aria-hidden="true" />
      <div className="wrap in">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        <DoubleRule />
        {children}
      </div>
    </section>
  );
}
