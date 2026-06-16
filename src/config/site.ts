import type { Product } from "@/types";

export const siteConfig = {
  brand: {
    name: "NATTY NELSON",
    tagline: "Built Different. Stay Natural.",
    logo: "/logo.svg",
    supportEmail: "support@nattynelson.com",
    phone: "+63 900 000 0000",
  },

  hero: {
    eyebrow: "384K+ ATHLETES TRUST THE SYSTEM",
    title: "Build a Physique That Commands Respect",
    subtitle:
      "No shortcuts. No fake natty. Just proven training, disciplined nutrition, and a system designed for real transformation.",
    cta: { label: "Start Your Transformation", href: "#shop" },
    image: "/images/natty-nelson.jpg",
  },

  cta: {
    title: "Stop Guessing. Start Building.",
    subtitle:
      "Programs, gear, and supplements built for serious lifters who want real, measurable results.",
    button: { label: "Browse Shop", href: "#shop" },
  },

  shipping: {
    flatFee: 100,
    freeShippingThreshold: 2500,
    currency: "PHP",
  },

  products: [
    {
      id: "p6",
      type: "simple",
      name: "Pisik Check Cap",
      tagline: "Minimal look. Maximum identity.",
      description:
        "Clean, structured cap designed for lifters who represent discipline inside and outside the gym.",
      image: "/images/cap.png",
      price: 999,
      badge: "BESTSELLER",
    },

    {
      id: "p7",
      type: "apparel",
      name: "Pisik Check Sando",
      tagline: "Built to train. Designed to stand out.",
      description:
        "Breathable training sando with an athletic cut to highlight your physique. Built for hard sessions.",
      image: "/images/sando-shirt.jpeg",
      price: 899,
      sizes: ["S", "M", "L", "XL"],
    },

    {
      id: "p8",
      type: "supplement",
      name: "Peanut Butter (High Protein)",
      tagline: "Clean calories. Real fuel.",
      description:
        "High-protein peanut butter for clean bulking and sustained energy. No unnecessary fillers.",
      image: "/images/peanut-butter.jpg",
      pricePerGram: 1.5,
      gramOptions: [100, 300, 500],
    },

    {
      id: "p9",
      type: "simple",
      name: "Pisik Check Tumbler",
      tagline: "Stay fueled. Stay locked in.",
      description:
        "Durable, gym-ready tumbler to keep your hydration consistent during every session.",
      image: "/images/tumbler.jpg",
      price: 999,
      badge: "BESTSELLER",
    },

    {
      id: "p10",
      type: "supplement",
      name: "Protein Mass Gainer",
      tagline: "Size. Strength. Recovery.",
      description:
        "Calorie-dense mass gainer designed to help you build size faster while supporting recovery.",
      image: "/images/protien-mass.jpg",
      pricePerGram: 1.5,
      gramOptions: [100, 300, 500],
    },

    {
      id: "p11",
      type: "supplement",
      name: "Pro Matrix Whey Blend",
      tagline: "Sustain muscle growth.",
      description:
        "Multi-source protein blend for sustained release and better muscle recovery.",
      image: "/images/promatrix-protien.jpg",
      pricePerGram: 1.5,
      gramOptions: [100, 300, 500],
    },

    {
      id: "p12",
      type: "supplement",
      name: "Whey Protein Isolate",
      tagline: "Pure protein. No compromise.",
      description:
        "Fast-absorbing whey isolate to support lean muscle growth and post-workout recovery.",
      image: "/images/whey-protien.jpg",
      pricePerGram: 1.5,
      gramOptions: [100, 300, 500],
    },

    {
      id: "p1",
      type: "simple",
      name: "Workout Program",
      tagline: "Train with structure. Build with intent.",
      description:
        "A complete hypertrophy system focused on strength, aesthetics, and progressive overload.",
      image: "/images/workout-program.png",
      price: 999,
      badge: "BESTSELLER",
    },

    {
      id: "p2",
      type: "simple",
      name: "Nutrition Plan",
      tagline: "Eat with purpose.",
      description:
        "Step-by-step nutrition system for bulking or cutting—no guessing, just execution.",
      image: "/images/nutrition-plan.png",
      price: 799,
    },

    {
      id: "p3",
      type: "simple",
      name: "1-on-1 Coaching",
      tagline: "Direct guidance. Real accountability.",
      description:
        "Personalized coaching with weekly check-ins, adjustments, and direct access for maximum results.",
      image: "/images/one-on-one.png",
      price: 1499,
      badge: "LIMITED",
    },

    {
      id: "p5",
      type: "supplement",
      name: "Creatine Monohydrate",
      tagline: "Strength. Power. Performance.",
      description:
        "Pure creatine monohydrate to increase strength, endurance, and muscle volume.",
      image:
        "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=900&q=80",
      pricePerGram: 1.5,
      gramOptions: [100, 300, 500],
    },
  ] as Product[],
} as const;

export type SiteConfig = typeof siteConfig;