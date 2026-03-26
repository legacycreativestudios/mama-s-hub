export interface Product {
  id: string;
  name: string;
  price: number;
  merchant: string;
  image: string;
  category: string;
  description: string;
  features: string[];
  specs: Record<string, string>;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Organic Bamboo Nursing Pads",
    price: 4500,
    merchant: "EcoMama Solutions",
    image: "/src/assets/shop/organic_nursing_pads.png",
    category: "Maternal Care",
    description: "Ultra-soft, breathable, and highly absorbent nursing pads made from 100% organic bamboo. Designed for maximum comfort and leak protection.",
    features: [
      "100% Organic Bamboo",
      "Washable and Reusable",
      "Triple-layer protection",
      "Contoured shape for natural fit"
    ],
    specs: {
      "Material": "Organic Bamboo Fibers",
      "Count": "Pack of 8",
      "Care": "Machine Washable",
      "Origin": "Locally Sourced"
    }
  },
  {
    id: "2",
    name: "Pure Cotton Baby Swaddle Set",
    price: 12000,
    merchant: "Little Joys",
    image: "/src/assets/shop/cotton_swaddle_set.png",
    category: "Baby Essentials",
    description: "A premium set of three muslin swaddles made from GOTS-certified organic cotton. Perfect for newborns to ensure a restful sleep.",
    features: [
      "GOTS Certified Organic Cotton",
      "Breathable weave to prevent overheating",
      "Generous size (47x47 inches)",
      "Non-toxic dyes"
    ],
    specs: {
      "Material": "100% Musslin Cotton",
      "Size": "120cm x 120cm",
      "Quantity": "3 Swaddles",
      "Pattern": "Nature Inspired"
    }
  },
  {
    id: "3",
    name: "Prenatal Multivitamin Gums",
    price: 8500,
    merchant: "WellnessHub",
    image: "/src/assets/shop/prenatal_vitamins.png",
    category: "Nutrition",
    description: "Delicious and nutritious prenatal vitamins in gummy form. Contains essential Folic Acid, Iron, and Vitamin D for healthy fetal development.",
    features: [
      "Formulated for expectant mothers",
      "Contains 800mcg Folic Acid",
      "No artificial colors or flavors",
      "Easy on the stomach"
    ],
    specs: {
      "Type": "Gummies",
      "Supply": "60 Days",
      "Focus": "Fetal Development",
      "Certification": "FDA Approved"
    }
  },
  {
    id: "4",
    name: "Postpartum Recovery Tea",
    price: 3200,
    merchant: "Herbal Healing",
    image: "/src/assets/shop/recovery_tea.png",
    category: "Self-Care",
    description: "A gentle herbal blend designed to support recovery and lactation after birth. Caffeine-free and naturally soothing.",
    features: [
      "Traditional herbal blend",
      "Supports milk production",
      "Reduces bloating",
      "100% Natural ingredients"
    ],
    specs: {
      "Ingredients": "Raspberry Leaf, Nettle, Fennel",
      "Form": "Loose Leaf",
      "Weight": "100g",
      "Brew": "Steep for 5-7 mins"
    }
  },
  {
    id: "5",
    name: "Smart Baby Monitor 2.0",
    price: 45000,
    merchant: "TechNest",
    image: "/src/assets/shop/smart_baby_monitor.png",
    category: "Baby Essentials",
    description: "Next-generation baby monitor with HD video, night vision, and room temperature tracking. Includes a mobile app for remote viewing.",
    features: [
      "1080p HD Video",
      "Two-way audio",
      "Cry detection alerts",
      "Wi-Fi connected app"
    ],
    specs: {
      "Resolution": "1080p HD",
      "Connectivity": "Wi-Fi 2.4GHz",
      "Storage": "Cloud / SD Card",
      "Warranty": "1 Year"
    }
  },
  {
    id: "6",
    name: "Natural Stretch Mark Oil",
    price: 6800,
    merchant: "Pure Glow",
    image: "/src/assets/shop/stretch_mark_oil.png",
    category: "Maternal Care",
    description: "A luxurious blend of Jojoba, Rosehip, and Almond oils to improve skin elasticity and reduce the appearance of stretch marks.",
    features: [
      "Fragrance-free",
      "Fast-absorbing formula",
      "Safe during pregnancy",
      "Dermatologically tested"
    ],
    specs: {
      "Volume": "100ml",
      "Base": "Jojoba & Rosehip",
      "Skin Type": "Sensitive",
      "Frequency": "Daily Use"
    }
  },
  {
    id: "7",
    name: "Ergonomic Nursing Pillow",
    price: 18500,
    merchant: "Comfort Solutions",
    image: "/src/assets/shop/nursing_pillow.png",
    category: "Maternal Care",
    description: "Expertly designed pillow to support correct breastfeeding posture and reduce strain on back and arms.",
    features: [
      "Firm, flat surface",
      "Removable cotton cover",
      "Silent release buckle",
      "Integrated storage pocket"
    ],
    specs: {
      "Shape": "Contoured C-Shape",
      "Cover": "Organic Cotton",
      "Fill": "Hypoallergenic Polyfill",
      "Width": "24 inches"
    }
  },
  {
    id: "8",
    name: "Baby's First Library Set",
    price: 9500,
    merchant: "Early Readers",
    image: "/src/assets/shop/baby_library_set.png",
    category: "Baby Essentials",
    description: "A curated set of 5 board books focusing on high-contrast images and simple words to stimulate early brain development.",
    features: [
      "High-contrast illustrations",
      "Durable board pages",
      "Safe rounded corners",
      "Stimulates visual senses"
    ],
    specs: {
      "Format": "Board Books",
      "Count": "5 Books",
      "Age": "0-12 Months",
      "Theme": "Sensory Development"
    }
  }
];
