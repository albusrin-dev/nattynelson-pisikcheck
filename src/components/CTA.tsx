import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function CTA() {
  const { cta } = siteConfig;

  return (
    <section className="mx-auto my-24 max-w-5xl rounded-2xl border border-white/10 bg-surface px-6 py-16 text-center shadow-glow">

      <h2 className="font-display text-4xl tracking-wide text-white sm:text-5xl">
        {cta.title}
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-muted">
        {cta.subtitle}
      </p>

      <Link
        href={cta.button.href}
        className="mt-10 inline-flex h-14 items-center justify-center rounded-md bg-primary px-10 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-primaryDark shadow-glow"
      >
        {cta.button.label}
      </Link>

    </section>
  );
}