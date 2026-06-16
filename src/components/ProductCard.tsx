import Link from "next/link";
import type { Product } from "@/types";
import { formatPHP } from "@/lib/currency";

export default function ProductCard({ product }: { product: Product }) {
  const priceLabel =
    product.type === "supplement"
      ? `From ${formatPHP(product.pricePerGram * product.gramOptions[0])}`
      : formatPHP(product.price);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-surface transition duration-300 hover:border-primary/40 hover:shadow-glow">

      {/* IMAGE */}
      <div className="relative aspect-square overflow-hidden bg-black">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {/* DARK GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80" />

        {/* BADGE */}
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-md bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-glow">
            {product.badge}
          </span>
        )}
      </div>

      {/* CONTENT */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl uppercase tracking-wide text-white">
          {product.name}
        </h3>

        <p className="mt-1 text-sm text-muted">
          {product.tagline}
        </p>

        <div className="mt-4 flex items-end justify-between">
          <span className="text-lg font-semibold text-white">
            {priceLabel}
          </span>

          <Link
            href={`/checkout?id=${product.id}`}
            className="rounded-md bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-primaryDark hover:shadow-glow"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </article>
  );
}