import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the database functions
vi.mock("./db", () => ({
  getSpaceByCode: vi.fn(),
  createSpaceReservation: vi.fn(),
  getWorkshopTypeBySlug: vi.fn(),
  createWorkshopBooking: vi.fn(),
  createInquiry: vi.fn(),
}));

// Mock the notification function
vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

import * as db from "./db";
import { notifyOwner } from "./_core/notification";

function createMockContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("spaceReservation.create", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("creates a space reservation and notifies owner", async () => {
    const mockSpace = {
      id: 1,
      code: "A",
      name: "Space A",
      nameJa: "スペースA",
      location: "59rakuji",
    };

    vi.mocked(db.getSpaceByCode).mockResolvedValue(mockSpace as any);
    vi.mocked(db.createSpaceReservation).mockResolvedValue({} as any);

    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.spaceReservation.create({
      spaceCode: "A",
      guestName: "テスト太郎",
      guestEmail: "test@example.com",
      guestPhone: "090-1234-5678",
      reservationDate: "2025-02-01",
      startTime: "10:00",
      endTime: "12:00",
      purpose: "展示会",
      numberOfGuests: 5,
    });

    expect(result).toEqual({ success: true });
    expect(db.getSpaceByCode).toHaveBeenCalledWith("A");
    expect(db.createSpaceReservation).toHaveBeenCalledWith(
      expect.objectContaining({
        spaceId: 1,
        guestName: "テスト太郎",
        guestEmail: "test@example.com",
        status: "pending",
      })
    );
    expect(notifyOwner).toHaveBeenCalledWith(
      expect.objectContaining({
        title: expect.stringContaining("スペースA"),
      })
    );
  });

  it("throws error when space is not found", async () => {
    vi.mocked(db.getSpaceByCode).mockResolvedValue(undefined);

    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.spaceReservation.create({
        spaceCode: "Z",
        guestName: "テスト太郎",
        guestEmail: "test@example.com",
        reservationDate: "2025-02-01",
        startTime: "10:00",
        endTime: "12:00",
      })
    ).rejects.toThrow("スペースが見つかりません");
  });
});

describe("workshopBooking.create", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("creates a workshop booking and notifies owner", async () => {
    const mockWorkshop = {
      id: 1,
      slug: "shippo-yaki",
      name: "Cloisonné Enamel",
      nameJa: "七宝焼き体験",
      price: "8000",
    };

    vi.mocked(db.getWorkshopTypeBySlug).mockResolvedValue(mockWorkshop as any);
    vi.mocked(db.createWorkshopBooking).mockResolvedValue({} as any);

    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.workshopBooking.create({
      workshopSlug: "shippo-yaki",
      guestName: "テスト花子",
      guestEmail: "hanako@example.com",
      guestPhone: "080-9876-5432",
      sessionDate: "2025-02-15",
      startTime: "10:00",
      numberOfParticipants: 2,
    });

    expect(result).toEqual({ success: true });
    expect(db.createWorkshopBooking).toHaveBeenCalledWith(
      expect.objectContaining({
        guestName: "テスト花子",
        guestEmail: "hanako@example.com",
        numberOfParticipants: 2,
        totalPrice: "16000", // 8000 * 2
        status: "pending",
      })
    );
    expect(notifyOwner).toHaveBeenCalledWith(
      expect.objectContaining({
        title: expect.stringContaining("七宝焼き体験"),
      })
    );
  });
});

describe("inquiry.create", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("creates an inquiry and notifies owner", async () => {
    vi.mocked(db.createInquiry).mockResolvedValue({} as any);

    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.inquiry.create({
      type: "space",
      name: "山田太郎",
      email: "yamada@example.com",
      phone: "03-1234-5678",
      company: "株式会社テスト",
      message: "スペースレンタルについて相談したいです。",
    });

    expect(result).toEqual({ success: true });
    expect(db.createInquiry).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "space_rental",
        name: "山田太郎",
        email: "yamada@example.com",
        status: "new",
      })
    );
    expect(notifyOwner).toHaveBeenCalledWith(
      expect.objectContaining({
        title: expect.stringContaining("山田太郎"),
      })
    );
  });

  it("maps inquiry types correctly", async () => {
    vi.mocked(db.createInquiry).mockResolvedValue({} as any);

    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const typeMapping = [
      { input: "space", expected: "space_rental" },
      { input: "workshop", expected: "workshop" },
      { input: "exhibition", expected: "event" },
      { input: "event", expected: "event" },
      { input: "artist", expected: "collaboration" },
      { input: "artwork", expected: "artwork" },
      { input: "other", expected: "general" },
    ];

    for (const { input, expected } of typeMapping) {
      vi.clearAllMocks();
      
      await caller.inquiry.create({
        type: input,
        name: "テスト",
        email: "test@example.com",
        message: "テストメッセージ",
      });

      expect(db.createInquiry).toHaveBeenCalledWith(
        expect.objectContaining({
          type: expected,
        })
      );
    }
  });
});
