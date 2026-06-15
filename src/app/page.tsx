import Hero from "@/components/Hero";
import CTA from "@/components/CTA";
import ProductCard from "@/components/ProductCard";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section id="shop" className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-neon">THE LINEUP</p>
            <h2 className="mt-2 font-display text-4xl tracking-wide text-white sm:text-5xl">
              Shop the Drop
            </h2>
          </div>
          <p className="hidden text-sm text-muted sm:block">
            Flat ₱{siteConfig.shipping.flatFee} shipping · Free over ₱{siteConfig.shipping.freeShippingThreshold.toLocaleString()}
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
