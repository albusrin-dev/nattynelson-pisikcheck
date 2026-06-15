import type { Product } from "@/types";

export const siteConfig = {
  brand: {
    name: "IRONFORGE",
    tagline: "Built for the Relentless",
    logo: "/logo.svg",
    supportEmail: "hallowpers@gmail.com",
    phone: "+63 900 000 0000",
  },
  hero: {
    eyebrow: "PREMIUM FITNESS GEAR",
    title: "Forge a Body That Refuses to Break",
    subtitle:
      "Engineered apparel, lab-tested supplements, and gear trusted by athletes across the Philippines.",
    cta: { label: "Shop the Drop", href: "#shop" },
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80",
  },
  cta: {
    title: "Train Harder. Recover Smarter.",
    subtitle: "Free shipping on orders over ₱2,500. Cash on delivery available nationwide.",
    button: { label: "Browse Products", href: "#shop" },
  },
  shipping: {
    flatFee: 100,
    freeShippingThreshold: 2500,
    currency: "PHP",
  },
  products: [
    {
      id: "iron-tee",
      type: "apparel",
      name: "Iron Performance Tee",
      tagline: "Moisture-wicking. Squat-tested.",
      description:
        "Lightweight 4-way stretch performance tee with reinforced seams and anti-odor finish.",
      image:
        "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80",
      price: 899,
      sizes: ["S", "M", "L", "XL"],
      badge: "BESTSELLER",
    },
    {
      id: "forge-whey",
      type: "supplement",
      name: "ForgeWhey Isolate",
      tagline: "27g protein. Zero filler.",
      description:
        "Cold-filtered whey isolate. Chocolate Inferno. 90% protein per serving.",
      image:
        "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=900&q=80",
      pricePerGram: 2.4,
      gramOptions: [250, 500, 1000],
      badge: "NEW",
    },
    {
      id: "lifting-belt",
      type: "simple",
      name: "Titan Lifting Belt",
      tagline: "10mm leather. Lifetime warranty.",
      description:
        "Genuine cowhide power belt with double-prong steel buckle. One size, adjustable.",
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80",
      price: 1899,
    },
  ] as Product[],
} as const;

export type SiteConfig = typeof siteConfig;
