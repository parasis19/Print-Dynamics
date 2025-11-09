export interface Product {
  id: string
  name: string
  category: string
  description: string
  features: string[]
  image: string
}

export const products: Product[] = [
  {
    id: "infrared",
    name: "Infrared-Responsive Ink",
    category: "Security Inks",
    description:
      "Advanced security ink that responds to infrared scanning, perfect for high-security documents and anti-counterfeiting applications.",
    features: ["IR Detection Technology", "Document Authentication", "Invisible to Naked Eye", "High Durability"],
    image: "/infrared.jpg",
  },
  {
    id: "latent",
    name: "Latent Image Ink",
    category: "Security Inks",
    description:
      "Creates hidden images that appear under specific viewing angles, ideal for security features and premium packaging applications.",
    features: ["Hidden Image Technology", "Multi-Angle Viewing", "Premium Aesthetics", "Counterfeit Prevention"],
    image: "/coin.jpg",
  },
  {
    id: "taggant",
    name: "Taggant Anti-Counterfeit Ink",
    category: "Security Inks",
    description:
      "Embedded with microscopic particles for unique identification and traceability of authentic products.",
    features: ["Unique Identification", "Product Traceability", "Authentication Database", "Supply Chain Integration"],
    image: "/up.jpg",
  },
  {
    id: "garment",
    name: "Garment-Textile Decoration Inks",
    category: "Garment & Textile",
    description:
      "Premium quality inks for vibrant, durable prints on textiles with excellent color fastness and wash resistance.",
    features: ["Vibrant Colors", "Excellent Wash Fastness", "Soft Hand Feel", "Eco-Friendly Formulation"],
    image: "/special.jpg",
  },
  {
    id: "plastisol",
    name: "Plastisol Special Effects",
    category: "Garment & Textile",
    description: "Create stunning 3D effects and dimensional prints with our advanced plastisol technology.",
    features: ["3D Effects", "Dimensional Texture", "Superior Durability", "Wide Color Range"],
    image: "/machine.jpg",
  },
  {
    id: "dtg",
    name: "Water-Based DTG Inks",
    category: "Garment & Textile",
    description:
      "Eco-friendly water-based direct-to-garment inks delivering stunning, detailed prints on cotton and blends.",
    features: ["Water-Based Formula", "Environmental Friendly", "Sharp Detail Printing", "Quick Drying"],
    image: "/fyile.jpg",
  },
  {
    id: "discharge",
    name: "Discharge Reactive Inks",
    category: "Garment & Textile",
    description: "Reactive inks that chemically bond with fabrics for permanent, vibrant color that won't fade.",
    features: ["Chemical Bond Formation", "Permanent Color", "Vibrant Shades", "Long-Lasting"],
    image: "/cars2.jpg",
  },
  {
    id: "thermo",
    name: "Thermo Reveal Ink",
    category: "Magic Printing Inks",
    description:
      "Temperature-sensitive ink that reveals hidden images when heat is applied, perfect for interactive packaging.",
    features: ["Temperature Sensitive", "Hidden Image Reveal", "Interactive Design", "Multiple Color States"],
    image: "/thermo.jpg",
  },
  {
    id: "photochromic",
    name: "Photochromic Ink",
    category: "Magic Printing Inks",
    description: "UV-reactive ink that changes color under sunlight and returns to original color in shade.",
    features: ["UV Reactive", "Color Changing", "Reversible Effect", "Eye-Catching Design"],
    image: "/irreversible.jpg",
  },
  {
    id: "uv-glow",
    name: "UV Glow Ink",
    category: "Magic Printing Inks",
    description:
      "Luminous ink that glows vibrantly under UV/blacklight, ideal for entertainment and security applications.",
    features: ["UV Fluorescent", "Bright Luminescence", "High Visibility", "Extended Glow Duration"],
    image: "/iridescent.jpg",
  },
  {
    id: "aromatic",
    name: "Aromatic Printing Inks",
    category: "Magic Printing Inks",
    description: "Scented inks that release pleasant fragrances when printed, creating memorable sensory experiences.",
    features: ["Pleasant Fragrance", "Scent Release", "Memorable Experience", "Premium Packaging"],
    image: "/aroma.jpg",
  },
  {
    id: "rub-sniff",
    name: "Rub & Sniff Fragrance Inks",
    category: "Specialty Effects",
    description:
      "Encapsulated fragrance inks that release aroma when scratched or rubbed, perfect for promotional materials.",
    features: ["Scratch-Release Technology", "Long-Lasting Aroma", "Encapsulation Method", "Custom Fragrances"],
    image: "/rub-and-sniff-250x250.jpg",
  },
  {
    id: "aroma-capsules",
    name: "Long-Life Aroma Microcapsules",
    category: "Specialty Effects",
    description: "Advanced microcapsule technology that preserves fragrance for extended periods without degradation.",
    features: ["Extended Fragrance Life", "Microencapsulation", "Odor Preservation", "Controlled Release"],
    image: "/dosage.jpg",
  },
  {
    id: "effects-coating",
    name: "Special Effects Coatings",
    category: "Specialty Effects",
    description: "Specialized coating solutions for creating unique visual and tactile effects on printed materials.",
    features: ["Texture Enhancement", "Visual Effects", "Premium Feel", "Unique Finishes"],
    image: "/perfume.jpg",
  },
]
