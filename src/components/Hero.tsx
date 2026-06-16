import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Hero() {
  const { hero } = siteConfig;

  return (
    <section className="relative overflow-hidden">

      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center opacity-50"
        style={{ backgroundImage: `url(${hero.image})` }}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/80 to-bg" />

      {/* CONTENT */}
      <div className="mx-auto max-w-6xl px-4 py-28 sm:py-36">

        {/* EYEBROW */}
        <p className="text-xs font-semibold tracking-[0.35em] text-primary uppercase">
          {hero.eyebrow}
        </p>

        {/* HEADLINE */}
        <h1 className="mt-4 font-display text-5xl leading-[0.95] tracking-wide text-white sm:text-7xl">
          {hero.title}
        </h1>

        {/* SUBTEXT */}
        <p className="mt-6 max-w-xl text-lg text-muted">
          {hero.subtitle}
        </p>

        {/* CTA */}
        <Link
          href={hero.cta.href}
          className="mt-10 inline-flex h-14 items-center justify-center rounded-md bg-primary px-8 text-sm font-bold uppercase tracking-wide text-white shadow-glow transition hover:bg-primaryDark hover:shadow-glow"
        >
          {hero.cta.label}
        </Link>

        {/* TRUST LINE (VERY IMPORTANT FOR CONVERSION) */}
        <p className="mt-6 text-sm text-muted">
          Trusted by 300+ lifters • Nationwide shipping 🇵🇭
        </p>

      </div>
    </section>
  );
}