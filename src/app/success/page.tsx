"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { loadOrder } from "@/lib/storage";
import { formatPHP } from "@/lib/currency";
import { formatAddress } from "@/lib/address";
import type { Order } from "@/types";

export default function SuccessPage() {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    setOrder(loadOrder());
  }, []);

  return (
    <div className="mx-auto max-w-2xl px-4 py-20">
      <div className="rounded-2xl border border-neon/40 bg-surface p-8 text-center shadow-neon">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-neon text-bg">
          ✓
        </div>
        <h1 className="mt-4 font-display text-4xl tracking-wide text-white">Order Confirmed</h1>
        <p className="mt-2 text-muted">
          Thank you! We've emailed your receipt and our team has been notified.
        </p>

        {order && (
          <div className="mt-8 text-left">
            <h2 className="font-display text-xl text-white">Order #{order.id}</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <Row label="Product" value={order.line.productName} />
              {order.line.variant.size && <Row label="Size" value={order.line.variant.size} />}
              {order.line.variant.grams && <Row label="Size" value={`${order.line.variant.grams}g`} />}
              <Row label="Quantity" value={String(order.line.quantity)} />
              <Row label="Subtotal" value={formatPHP(order.line.subtotal)} />
              <Row label="Shipping" value={order.shipping === 0 ? "FREE" : formatPHP(order.shipping)} />
              <div className="my-2 border-t border-white/10" />
              <Row label="Total" value={formatPHP(order.total)} bold />
              <div className="my-2 border-t border-white/10" />
              <Row label="Ship to" value={order.address.fullName} />
              <p className="text-xs text-muted">{formatAddress(order.address)}</p>
            </dl>
          </div>
        )}

        <Link
          href="/"
          className="mt-10 inline-flex h-12 items-center justify-center rounded-md bg-neon px-8 text-sm font-bold uppercase tracking-wide text-bg hover:bg-neonDim"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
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
