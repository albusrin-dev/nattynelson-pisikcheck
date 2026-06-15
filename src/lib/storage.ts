import type { Order } from "@/types";

const KEY = "ironforge:last-order";

export function saveOrder(order: Order) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(KEY, JSON.stringify(order));
}

export function loadOrder(): Order | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Order;
  } catch {
    return null;
  }
}

export function clearOrder() {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(KEY);
}
