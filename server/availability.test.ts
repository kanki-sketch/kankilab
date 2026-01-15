import { describe, expect, it, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import * as db from "./db";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createTestContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("Space Availability API", () => {
  it("should return availability data for a space", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const today = new Date();
    const startDate = today.toISOString().split('T')[0];
    const endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0).toISOString().split('T')[0];

    const result = await caller.space.getAvailability({
      spaceId: 1,
      startDate,
      endDate,
    });

    expect(result).toBeDefined();
    expect(result).toHaveProperty("bookedDates");
    expect(result).toHaveProperty("blockedDates");
    expect(result).toHaveProperty("operatingHours");
    expect(Array.isArray(result.bookedDates)).toBe(true);
    expect(Array.isArray(result.blockedDates)).toBe(true);
    expect(Array.isArray(result.operatingHours)).toBe(true);
  });

  it("should return empty arrays when no data exists", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    // Use a future date range with no reservations
    const futureDate = new Date();
    futureDate.setFullYear(futureDate.getFullYear() + 2);
    const startDate = futureDate.toISOString().split('T')[0];
    const endDate = new Date(futureDate.getFullYear(), futureDate.getMonth() + 1, 0).toISOString().split('T')[0];

    const result = await caller.space.getAvailability({
      spaceId: 1,
      startDate,
      endDate,
    });

    expect(result.bookedDates).toEqual([]);
    expect(result.blockedDates).toEqual([]);
  });
});

describe("Database Availability Functions", () => {
  it("should get space operating hours", async () => {
    const hours = await db.getSpaceOperatingHours(1);
    expect(Array.isArray(hours)).toBe(true);
  });

  it("should get space availability blocks", async () => {
    const today = new Date();
    const startDate = today.toISOString().split('T')[0];
    const endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0).toISOString().split('T')[0];

    const blocks = await db.getSpaceAvailabilityBlocks(1, startDate, endDate);
    expect(Array.isArray(blocks)).toBe(true);
  });

  it("should get space reservations for date range", async () => {
    const today = new Date();
    const startDate = today.toISOString().split('T')[0];
    const endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0).toISOString().split('T')[0];

    const reservations = await db.getSpaceReservationsForDateRange(1, startDate, endDate);
    expect(Array.isArray(reservations)).toBe(true);
  });
});
