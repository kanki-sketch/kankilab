import { describe, expect, it, vi, beforeEach } from "vitest";
import { getWorkshopBySlug, WORKSHOP_PRODUCTS, formatPriceJpy } from "./stripe/products";

describe("Stripe Products", () => {
  describe("getWorkshopBySlug", () => {
    it("returns correct workshop for shippo-yaki", () => {
      const workshop = getWorkshopBySlug("shippo-yaki");
      expect(workshop).toBeDefined();
      expect(workshop?.nameJa).toBe("七宝焼き体験");
      expect(workshop?.priceJpy).toBe(8000);
    });

    it("returns correct workshop for etsuke", () => {
      const workshop = getWorkshopBySlug("etsuke");
      expect(workshop).toBeDefined();
      expect(workshop?.nameJa).toBe("絵付け体験");
      expect(workshop?.priceJpy).toBe(6000);
    });

    it("returns correct workshop for pate-de-verre", () => {
      const workshop = getWorkshopBySlug("pate-de-verre");
      expect(workshop).toBeDefined();
      expect(workshop?.nameJa).toBe("パート・ド・ヴェール体験");
      expect(workshop?.priceJpy).toBe(10000);
    });

    it("returns undefined for unknown slug", () => {
      const workshop = getWorkshopBySlug("unknown");
      expect(workshop).toBeUndefined();
    });
  });

  describe("WORKSHOP_PRODUCTS", () => {
    it("contains all three workshop types", () => {
      expect(WORKSHOP_PRODUCTS).toHaveLength(3);
    });

    it("all products have required fields", () => {
      for (const product of WORKSHOP_PRODUCTS) {
        expect(product.slug).toBeDefined();
        expect(product.name).toBeDefined();
        expect(product.nameJa).toBeDefined();
        expect(product.description).toBeDefined();
        expect(product.priceJpy).toBeGreaterThan(0);
        expect(product.duration).toBeGreaterThan(0);
      }
    });
  });

  describe("formatPriceJpy", () => {
    it("formats price correctly", () => {
      const formatted = formatPriceJpy(8000);
      expect(formatted).toContain("8,000");
    });

    it("formats large price correctly", () => {
      const formatted = formatPriceJpy(100000);
      expect(formatted).toContain("100,000");
    });
  });
});
