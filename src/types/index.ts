export type ApparelSize = "S" | "M" | "L" | "XL";
export type SupplementGrams = 250 | 500 | 1000;

export interface BaseProduct {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  badge?: string;
}

export interface ApparelProduct extends BaseProduct {
  type: "apparel";
  price: number;
  sizes: ApparelSize[];
}

export interface SupplementProduct extends BaseProduct {
  type: "supplement";
  pricePerGram: number;
  gramOptions: SupplementGrams[];
}

export interface SimpleProduct extends BaseProduct {
  type: "simple";
  price: number;
}

export type Product = ApparelProduct | SupplementProduct | SimpleProduct;

export interface Variant {
  size?: ApparelSize;
  grams?: SupplementGrams;
}

export interface Address {
  fullName: string;
  phone: string;
  province: string;
  city: string;
  barangay: string;
  street: string;
  houseNumber?: string;
  country: string;
}

export interface OrderLine {
  productId: string;
  productName: string;
  type: Product["type"];
  variant: Variant;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Order {
  id: string;
  createdAt: string;
  line: OrderLine;
  address: Address;
  shipping: number;
  total: number;
  customerEmail: string;
}
