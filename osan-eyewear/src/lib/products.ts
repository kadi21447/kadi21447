export interface Product {
  id: string;
  name: string;
  character: string;
  price: number;
  currency: string;
  color: string;
  accentHex: string;
  description: string;
  features: string[];
}

export const products: Product[] = [
  {
    id: "clover-red",
    name: "Clover",
    character: "Clover",
    price: 375,
    currency: "SAR",
    color: "Red",
    accentHex: "#C41E3A",
    description:
      "Bold crimson frames inspired by Clover's fearless confidence. Handcrafted acetate with titanium temple tips and UV400 polarized lenses.",
    features: [
      "Handcrafted Italian acetate",
      "Titanium temple tips",
      "UV400 polarized lenses",
      "Limited edition serial number",
      "Premium leather case included",
    ],
  },
  {
    id: "alex-yellow",
    name: "Alex",
    character: "Alex",
    price: 375,
    currency: "SAR",
    color: "Yellow",
    accentHex: "#D4A017",
    description:
      "Warm golden frames channeling Alex's athletic elegance. Lightweight titanium construction with anti-reflective coating.",
    features: [
      "Lightweight titanium frame",
      "Anti-reflective coating",
      "UV400 polarized lenses",
      "Limited edition serial number",
      "Premium leather case included",
    ],
  },
  {
    id: "sam-green",
    name: "Sam",
    character: "Sam",
    price: 375,
    currency: "SAR",
    color: "Green",
    accentHex: "#2E8B57",
    description:
      "Deep emerald frames reflecting Sam's intellectual sophistication. Japanese hinges with spring-loaded temples for perfect fit.",
    features: [
      "Japanese spring hinges",
      "Scratch-resistant lenses",
      "UV400 polarized lenses",
      "Limited edition serial number",
      "Premium leather case included",
    ],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
