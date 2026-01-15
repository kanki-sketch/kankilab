/**
 * Stripe Product Definitions
 * Define all products and prices for the Kanki Lab platform
 */

export interface WorkshopProduct {
  slug: string;
  name: string;
  nameJa: string;
  description: string;
  priceJpy: number;
  duration: number; // minutes
}

export const WORKSHOP_PRODUCTS: WorkshopProduct[] = [
  {
    slug: "shippo-yaki",
    name: "Cloisonné Enamel Workshop",
    nameJa: "七宝焼き体験",
    description: "Traditional Japanese cloisonné enamel art experience",
    priceJpy: 8000,
    duration: 120,
  },
  {
    slug: "etsuke",
    name: "Ceramic Painting Workshop",
    nameJa: "絵付け体験",
    description: "Learn the art of Japanese ceramic painting",
    priceJpy: 6000,
    duration: 90,
  },
  {
    slug: "pate-de-verre",
    name: "Pâte de Verre Workshop",
    nameJa: "パート・ド・ヴェール体験",
    description: "Glass paste technique workshop",
    priceJpy: 10000,
    duration: 150,
  },
];

export function getWorkshopBySlug(slug: string): WorkshopProduct | undefined {
  return WORKSHOP_PRODUCTS.find((p) => p.slug === slug);
}

export function formatPriceJpy(amount: number): string {
  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
  }).format(amount);
}
