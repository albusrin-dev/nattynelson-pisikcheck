import type { Product, Variant } from "@/types";

export interface PriceResult {
  unitPrice: number;
  subtotal: number;
}

export function calculatePrice(
  product: Product,
  variant: Variant,
  quantity: number
): PriceResult {
  const qty = Math.max(1, Math.floor(quantity));

  if (product.type === "apparel") {
    const unit = product.price;
    return { unitPrice: unit, subtotal: unit * qty };
  }

  if (product.type === "supplement") {
    const grams = variant.grams ?? product.gramOptions[0];
    const unit = product.pricePerGram * grams;
    return { unitPrice: unit, subtotal: unit * qty };
  }

  // simple
  const unit = product.price;
  return { unitPrice: unit, subtotal: unit * qty };
}

export function calculateShipping(subtotal: number, flatFee: number, threshold: number) {
  return subtotal >= threshold ? 0 : flatFee;
}
