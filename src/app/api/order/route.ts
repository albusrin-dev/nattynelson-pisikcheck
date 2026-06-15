import { NextResponse } from "next/server";
import type { Order } from "@/types";
import { formatAddress } from "@/lib/address";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const url = process.env.GOOGLE_SCRIPT_URL;
  if (!url) {
    return NextResponse.json({ ok: false, error: "GOOGLE_SCRIPT_URL not configured" }, { status: 500 });
  }

  let order: Order;
  try {
    order = (await req.json()) as Order;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const payload = {
    orderId: order.id,
    createdAt: order.createdAt,
    customerName: order.address.fullName,
    customerEmail: order.customerEmail,
    phone: order.address.phone,
    address: formatAddress(order.address),
    province: order.address.province,
    city: order.address.city,
    barangay: order.address.barangay,
    street: order.address.street,
    houseNumber: order.address.houseNumber ?? "",
    country: order.address.country,
    productId: order.line.productId,
    productName: order.line.productName,
    productType: order.line.type,
    variantSize: order.line.variant.size ?? "",
    variantGrams: order.line.variant.grams ?? "",
    quantity: order.line.quantity,
    unitPrice: order.line.unitPrice,
    subtotal: order.line.subtotal,
    shipping: order.shipping,
    total: order.total,
    currency: "PHP",
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
    });
    const text = await res.text();
    if (!res.ok) {
      return NextResponse.json({ ok: false, error: `Sheets webhook ${res.status}: ${text}` }, { status: 502 });
    }
    return NextResponse.json({ ok: true, sheetsResponse: text });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
