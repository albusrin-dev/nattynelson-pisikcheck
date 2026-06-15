import Link from "next/link";
import type { Product } from "@/types";
import { formatPHP } from "@/lib/currency";

export default function ProductCard({ product }: { product: Product }) {
  const priceLabel =
    product.type === "supplement"
      ? `from ${formatPHP(product.pricePerGram * product.gramOptions[0])}`
      : formatPHP(product.price);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-white/5 bg-surface transition hover:border-neon/40 hover:shadow-neon">
      <div className="relative aspect-square overflow-hidden bg-black">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded bg-neon px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-bg">
            {product.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl tracking-wide text-white">{product.name}</h3>
        <p className="mt-1 text-sm text-muted">{product.tagline}</p>
        <div className="mt-4 flex items-end justify-between">
          <span className="text-lg font-semibold text-white">{priceLabel}</span>
          <Link
            href={`/checkout?productId=${product.id}`}
            className="rounded-md bg-neon px-4 py-2 text-xs font-bold uppercase tracking-wide text-bg hover:bg-neonDim"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </article>
  );
}
