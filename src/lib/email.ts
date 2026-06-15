"use client";
import emailjs from "@emailjs/browser";
import type { Order } from "@/types";
import { formatPHP } from "./currency";
import { formatAddress } from "./address";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;
const TPL_CUSTOMER = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_CUSTOMER!;
const TPL_OWNER = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_OWNER!;
const OWNER_EMAIL = process.env.NEXT_PUBLIC_OWNER_EMAIL!;

let initialized = false;
function ensureInit() {
  if (!initialized && PUBLIC_KEY) {
    emailjs.init({ publicKey: PUBLIC_KEY });
    initialized = true;
  }
}

function variantLabel(order: Order) {
  const v = order.line.variant;
  if (v.size) return `Size ${v.size}`;
  if (v.grams) return `${v.grams}g`;
  return "—";
}

function buildParams(order: Order, toEmail: string) {
  return {
    to_email: toEmail,
    order_id: order.id,
    order_date: new Date(order.createdAt).toLocaleString("en-PH"),
    customer_name: order.address.fullName,
    customer_email: order.customerEmail,
    customer_phone: order.address.phone,
    shipping_address: formatAddress(order.address),
    product_name: order.line.productName,
    product_variant: variantLabel(order),
    quantity: order.line.quantity,
    unit_price: formatPHP(order.line.unitPrice),
    subtotal: formatPHP(order.line.subtotal),
    shipping: formatPHP(order.shipping),
    total: formatPHP(order.total),
  };
}

export async function sendOrderEmails(order: Order) {
  ensureInit();
  if (!SERVICE_ID || !PUBLIC_KEY) {
    console.warn("[email] EmailJS not configured");
    return;
  }
  const customer = emailjs.send(SERVICE_ID, TPL_CUSTOMER, buildParams(order, order.customerEmail));
  const owner = emailjs.send(SERVICE_ID, TPL_OWNER, buildParams(order, OWNER_EMAIL));
  await Promise.allSettled([customer, owner]);
}
