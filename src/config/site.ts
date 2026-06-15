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
    eyebrow: "384K+ FOLLOWERS BRAND",
    title: "Build a Physique That Demands Respect",
    subtitle:
      "No shortcuts. No fake natty. Just real training, real discipline, and real results. Follow a system designed to transform your body.",
    cta: { label: "Transform Your Physique", href: "#shop" },
    image:
      "/images/natty-nelson.jpg",
  },

  cta: {
    title: "Start Your Transformation Today",
    subtitle:
      "Programs, supplements, and gear built for serious lifters who want real results.",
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
      tagline: "Lorem epsum",
      description:
        "Lorem epsum",
      image:
        "/images/cap.png",
      price: 999,
      badge: "BESTSELLER",
    },
    
    {
      id: "p7",
      type: "apparel",
      name: "Pisik Check Sando",
      tagline: "Train hard. Stay natural.",
      description:
        "Lorem epsum",
      image:
        "/images/sando-shirt.jpeg",
      price: 899,
      sizes: ["S", "M", "L", "XL"],
    },

    {
      id: "p8",
      type: "supplement",
      name: "Peanut Butter",
      tagline: "Strength. Power. Recovery.",
      description:
        "Pure creatine monohydrate to increase strength, endurance, and muscle volume.",
      image:
        "/images/peanut-butter.jpg",
      pricePerGram: 1.5,
      gramOptions: [100, 300, 500],
    },
    {
      id: "p9",
      type: "simple",
      name: "Tumbler",
      tagline: "Lorem Epsum",
      description:
        "Lorem epsum",
      image:
        "/images/tumbler.jpg",
      price: 999,
      badge: "BESTSELLER",
    },

        {
      id: "p10",
      type: "supplement",
      name: "Protien Mass",
      tagline: "Strength. Power. Recovery.",
      description:
        "Pure creatine monohydrate to increase strength, endurance, and muscle volume.",
      image:
        "/images/protien-mass.jpg",
      pricePerGram: 1.5,
      gramOptions: [100, 300, 500],
    },
        {
      id: "p11",
      type: "supplement",
      name: "Pro Matrix",
      tagline: "Strength. Power. Recovery.",
      description:
        "Pure creatine monohydrate to increase strength, endurance, and muscle volume.",
      image:
        "/images/promatrix-protien.jpg",
      pricePerGram: 1.5,
      gramOptions: [100, 300, 500],
    },
        {
      id: "p12",
      type: "supplement",
      name: "Whey Protien",
      tagline: "Strength. Power. Recovery.",
      description:
        "Pure creatine monohydrate to increase strength, endurance, and muscle volume.",
      image:
        "/images/whey-protien.jpg",
      pricePerGram: 1.5,
      gramOptions: [100, 300, 500],
    },
    {
      id: "p1",
      type: "simple",
      name: "Workout Program",
      tagline: "Train like Natty Nelson",
      description:
        "A structured hypertrophy program focused on building a strong, aesthetic physique. Proven methods, real results.",
      image:
        "https://images.unsplash.com/photo-1558611848-73f7eb4001ab?auto=format&fit=crop&w=900&q=80",
      price: 999,
      badge: "BESTSELLER",
    },

    {
      id: "p2",
      type: "simple",
      name: "Nutrition Plan",
      tagline: "Eat for growth",
      description:
        "Step-by-step nutrition system to help you gain muscle or cut fat without guessing.",
      image:
        "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80",
      price: 799,
    },

    {
      id: "p3",
      type: "simple",
      name: "1-on-1 Coaching",
      tagline: "Direct access to Natty Nelson",
      description:
        "Personalized coaching, weekly check-ins, and direct guidance to maximize your transformation.",
      image:
        "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80",
      price: 1499,
      badge: "LIMITED",
    },

    {
      id: "p4",
      type: "apparel",
      name: "Natty Nelson Gym Tee",
      tagline: "Train hard. Stay natural.",
      description:
        "Premium gym shirt built for performance and style. Designed for lifters who take it seriously.",
      image:
        "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80",
      price: 899,
      sizes: ["S", "M", "L", "XL"],
    },

    {
      id: "p5",
      type: "supplement",
      name: "Creatine Monohydrate",
      tagline: "Strength. Power. Recovery.",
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