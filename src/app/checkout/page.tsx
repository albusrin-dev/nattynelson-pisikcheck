"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { calculatePrice, calculateShipping } from "@/lib/pricing";
import { formatPHP } from "@/lib/currency";
import { checkoutSchema } from "@/lib/validation";
import { sendOrderEmails } from "@/lib/email";
import { saveOrder } from "@/lib/storage";
import type { ApparelSize, Order, SupplementGrams, Variant } from "@/types";
import Button from "@/components/Button";

function CheckoutInner() {
  const router = useRouter();
  const params = useSearchParams();
  const productId = params.get("productId") ?? siteConfig.products[0].id;
  const product = siteConfig.products.find((p) => p.id === productId);

  const [size, setSize] = useState<ApparelSize | undefined>(
    product?.type === "apparel" ? product.sizes[0] : undefined
  );
  const [grams, setGrams] = useState<SupplementGrams | undefined>(
    product?.type === "supplement" ? product.gramOptions[0] : undefined
  );
  const [quantity, setQuantity] = useState(1);
  const [form, setForm] = useState({
    email: "",
    fullName: "",
    phone: "",
    province: "",
    city: "",
    barangay: "",
    street: "",
    houseNumber: "",
    country: "Philippines",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const variant: Variant = { size, grams };

  const price = useMemo(() => {
    if (!product) return { unitPrice: 0, subtotal: 0 };
    return calculatePrice(product, variant, quantity);
  }, [product, variant, quantity]);

  const shipping = calculateShipping(
    price.subtotal,
    siteConfig.shipping.flatFee,
    siteConfig.shipping.freeShippingThreshold
  );
  const total = price.subtotal + shipping;

  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl text-white">Product not found</h1>
        <Link href="/" className="mt-6 inline-block text-neon underline">Back to shop</Link>
      </div>
    );
  }

  const updateField = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const parsed = checkoutSchema.safeParse({
      ...form,
      productId: product!.id,
      quantity,
      size,
      grams,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }

    setSubmitting(true);
    try {
      const order: Order = {
        id: `IF-${Date.now().toString(36).toUpperCase()}`,
        createdAt: new Date().toISOString(),
        line: {
          productId: product!.id,
          productName: product!.name,
          type: product!.type,
          variant,
          quantity,
          unitPrice: price.unitPrice,
          subtotal: price.subtotal,
        },
        address: {
          fullName: form.fullName,
          phone: form.phone,
          province: form.province,
          city: form.city,
          barangay: form.barangay,
          street: form.street,
          houseNumber: form.houseNumber || undefined,
          country: form.country,
        },
        shipping,
        total,
        customerEmail: form.email,
      };

      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || `Order failed (${res.status})`);
      }

      await sendOrderEmails(order);
      saveOrder(order);
      router.push("/success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Link href="/" className="text-sm text-muted hover:text-white">← Back to shop</Link>
      <h1 className="mt-4 font-display text-4xl tracking-wide text-white sm:text-5xl">Checkout</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Variants */}
          <section className="rounded-xl border border-white/5 bg-surface p-6">
            <h2 className="font-display text-xl tracking-wide text-white">Your Selection</h2>
            <div className="mt-4 flex gap-4">
              <img src={product.image} alt={product.name} className="h-20 w-20 rounded object-cover" />
              <div>
                <p className="font-semibold text-white">{product.name}</p>
                <p className="text-sm text-muted">{product.tagline}</p>
              </div>
            </div>

            {product.type === "apparel" && (
              <div className="mt-6">
                <label className="text-xs uppercase tracking-wider text-muted">Size</label>
                <div className="mt-2 flex gap-2">
                  {product.sizes.map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setSize(s)}
                      className={`h-10 w-12 rounded border text-sm font-semibold ${
                        size === s
                          ? "border-neon bg-neon text-bg"
                          : "border-white/10 bg-surface2 text-white hover:border-white/30"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.type === "supplement" && (
              <div className="mt-6">
                <label className="text-xs uppercase tracking-wider text-muted">Size</label>
                <div className="mt-2 flex gap-2">
                  {product.gramOptions.map((g) => (
                    <button
                      type="button"
                      key={g}
                      onClick={() => setGrams(g)}
                      className={`h-10 rounded border px-4 text-sm font-semibold ${
                        grams === g
                          ? "border-neon bg-neon text-bg"
                          : "border-white/10 bg-surface2 text-white hover:border-white/30"
                      }`}
                    >
                      {g >= 1000 ? `${g / 1000}kg` : `${g}g`}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6">
              <label className="text-xs uppercase tracking-wider text-muted">Quantity</label>
              <div className="mt-2 inline-flex items-center rounded border border-white/10 bg-surface2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="h-10 w-10 text-white hover:bg-white/5"
                >
                  −
                </button>
                <span className="w-12 text-center text-white">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  className="h-10 w-10 text-white hover:bg-white/5"
                >
                  +
                </button>
              </div>
            </div>
          </section>

          {/* Contact + address */}
          <section className="rounded-xl border border-white/5 bg-surface p-6">
            <h2 className="font-display text-xl tracking-wide text-white">Shipping Details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Email" value={form.email} onChange={updateField("email")} type="email" required />
              <Field label="Full Name" value={form.fullName} onChange={updateField("fullName")} required />
              <Field label="Phone (09XXXXXXXXX)" value={form.phone} onChange={updateField("phone")} required />
              <Field label="Province" value={form.province} onChange={updateField("province")} required />
              <Field label="City / Municipality" value={form.city} onChange={updateField("city")} required />
              <Field label="Barangay" value={form.barangay} onChange={updateField("barangay")} required />
              <Field label="Street" value={form.street} onChange={updateField("street")} required />
              <Field label="House Number (optional)" value={form.houseNumber} onChange={updateField("houseNumber")} />
              <Field label="Country" value={form.country} onChange={updateField("country")} required />
            </div>
          </section>

          {error && (
            <div className="rounded border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200">
              {error}
            </div>
          )}

          <Button type="submit" size="lg" disabled={submitting} className="w-full">
            {submitting ? "Placing order…" : `Place Order — ${formatPHP(total)}`}
          </Button>
        </form>

        {/* Summary */}
        <aside className="h-fit rounded-xl border border-white/5 bg-surface p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-xl tracking-wide text-white">Order Summary</h2>
          <dl className="mt-6 space-y-3 text-sm">
            <Row label="Unit price" value={formatPHP(price.unitPrice)} />
            <Row label="Quantity" value={String(quantity)} />
            <Row label="Subtotal" value={formatPHP(price.subtotal)} />
            <Row
              label="Shipping"
              value={shipping === 0 ? "FREE" : formatPHP(shipping)}
            />
            <div className="my-2 border-t border-white/10" />
            <Row label="Total" value={formatPHP(total)} bold />
          </dl>
          <p className="mt-6 text-xs text-muted">
            By placing this order you agree to be contacted regarding delivery.
          </p>
        </aside>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-wider text-muted">{label}</span>
      <input
        value={value}
        onChange={onChange}
        type={type}
        required={required}
        className="mt-1 h-11 w-full rounded border border-white/10 bg-surface2 px-3 text-white outline-none transition focus:border-neon"
      />
    </label>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-muted">{label}</dt>
      <dd className={bold ? "text-lg font-bold text-white" : "text-white"}>{value}</dd>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="px-4 py-24 text-center text-muted">Loading…</div>}>
      <CheckoutInner />
    </Suspense>
  );
}
