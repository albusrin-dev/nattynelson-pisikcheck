import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function CTA() {
  const { cta } = siteConfig;
  return (
    <section className="mx-auto my-20 max-w-5xl rounded-2xl border border-neon/30 bg-surface px-6 py-14 text-center shadow-neon">
      <h2 className="font-display text-4xl tracking-wide text-white sm:text-5xl">{cta.title}</h2>
      <p className="mx-auto mt-4 max-w-2xl text-muted">{cta.subtitle}</p>
      <Link
        href={cta.button.href}
        className="mt-8 inline-flex h-12 items-center justify-center rounded-md bg-neon px-8 text-sm font-bold uppercase tracking-wide text-bg hover:bg-neonDim"
      >
        {cta.button.label}
      </Link>
    </section>
  );
}
