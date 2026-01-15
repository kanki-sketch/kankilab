import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { notifyOwner } from "./_core/notification";
import * as db from "./db";
import { stripeRouter } from "./stripe/checkout";
import { aiRouter } from "./ai/imageGeneration";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // Space Reservations
  spaceReservation: router({
    create: publicProcedure
      .input(z.object({
        spaceCode: z.string(),
        guestName: z.string().min(1),
        guestEmail: z.string().email(),
        guestPhone: z.string().optional(),
        reservationDate: z.string(),
        startTime: z.string(),
        endTime: z.string(),
        purpose: z.string().optional(),
        numberOfGuests: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        const space = await db.getSpaceByCode(input.spaceCode);
        if (!space) {
          throw new Error("スペースが見つかりません");
        }

        await db.createSpaceReservation({
          spaceId: space.id,
          guestName: input.guestName,
          guestEmail: input.guestEmail,
          guestPhone: input.guestPhone || null,
          reservationDate: new Date(input.reservationDate),
          startTime: input.startTime,
          endTime: input.endTime,
          purpose: input.purpose || null,
          numberOfGuests: input.numberOfGuests || 1,
          status: "pending",
        });

        // Notify owner
        await notifyOwner({
          title: `【スペース予約】${space.nameJa} - ${input.guestName}様`,
          content: `新しいスペース予約リクエストがありました。

スペース: ${space.nameJa} (${space.code})
お名前: ${input.guestName}
メール: ${input.guestEmail}
電話: ${input.guestPhone || "未入力"}
日付: ${input.reservationDate}
時間: ${input.startTime} - ${input.endTime}
人数: ${input.numberOfGuests || 1}名
目的: ${input.purpose || "未入力"}`,
        });

        return { success: true };
      }),
  }),

  // Workshop Bookings
  workshopBooking: router({
    create: publicProcedure
      .input(z.object({
        workshopSlug: z.string(),
        guestName: z.string().min(1),
        guestEmail: z.string().email(),
        guestPhone: z.string().optional(),
        sessionDate: z.string(),
        startTime: z.string(),
        numberOfParticipants: z.number().min(1),
      }))
      .mutation(async ({ input }) => {
        const workshopType = await db.getWorkshopTypeBySlug(input.workshopSlug);
        
        // Calculate price based on workshop type or use default
        const pricePerPerson = workshopType?.price ? Number(workshopType.price) : 8000;
        const totalPrice = pricePerPerson * input.numberOfParticipants;
        
        const workshopNames: Record<string, string> = {
          "shippo-yaki": "七宝焼き体験",
          "etsuke": "絵付け体験",
          "pate-de-verre": "パート・ド・ヴェール体験",
        };
        const workshopName = workshopNames[input.workshopSlug] || input.workshopSlug;

        await db.createWorkshopBooking({
          sessionId: 1, // Placeholder - in production would create/find session
          guestName: input.guestName,
          guestEmail: input.guestEmail,
          guestPhone: input.guestPhone || null,
          numberOfParticipants: input.numberOfParticipants,
          totalPrice: totalPrice.toString(),
          status: "pending",
          paymentStatus: "unpaid",
        });

        // Notify owner
        await notifyOwner({
          title: `【工房体験予約】${workshopName} - ${input.guestName}様`,
          content: `新しい工房体験予約リクエストがありました。

体験: ${workshopName}
お名前: ${input.guestName}
メール: ${input.guestEmail}
電話: ${input.guestPhone || "未入力"}
日付: ${input.sessionDate}
時間: ${input.startTime}
人数: ${input.numberOfParticipants}名
合計金額: ¥${totalPrice.toLocaleString()}`,
        });

        return { success: true };
      }),
  }),

  // Inquiries
  inquiry: router({
    create: publicProcedure
      .input(z.object({
        type: z.string(),
        name: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
        company: z.string().optional(),
        message: z.string().min(1),
        referenceId: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        const typeMap: Record<string, "general" | "space_rental" | "event" | "artwork" | "workshop" | "collaboration"> = {
          "space": "space_rental",
          "workshop": "workshop",
          "exhibition": "event",
          "event": "event",
          "shooting": "space_rental",
          "artist": "collaboration",
          "corporate": "general",
          "artwork": "artwork",
          "other": "general",
        };

        await db.createInquiry({
          type: typeMap[input.type] || "general",
          name: input.name,
          email: input.email,
          phone: input.phone || null,
          company: input.company || null,
          message: input.message,
          referenceId: input.referenceId || null,
          status: "new",
        });

        // Notify owner
        await notifyOwner({
          title: `【お問い合わせ】${input.name}様より`,
          content: `新しいお問い合わせがありました。

種別: ${input.type}
お名前: ${input.name}
メール: ${input.email}
電話: ${input.phone || "未入力"}
会社名: ${input.company || "未入力"}

内容:
${input.message}`,
        });

        return { success: true };
      }),
  }),

  // Artworks
  artwork: router({
    list: publicProcedure
      .input(z.object({
        featured: z.boolean().optional(),
        status: z.string().optional(),
      }).optional())
      .query(async ({ input }) => {
        return db.getAllArtworks(input);
      }),
    
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return db.getArtworkById(input.id);
      }),
  }),

  // Exhibitions
  exhibition: router({
    list: publicProcedure.query(async () => {
      return db.getAllExhibitions();
    }),
    
    byStatus: publicProcedure
      .input(z.object({ status: z.enum(["upcoming", "ongoing", "past"]) }))
      .query(async ({ input }) => {
        return db.getExhibitionsByStatus(input.status);
      }),
  }),

  // Stripe
  stripe: stripeRouter,

  // AI
  ai: aiRouter,

  // Spaces
  space: router({
    // Get space availability for a date range
    getAvailability: publicProcedure
      .input(z.object({
        spaceId: z.number(),
        startDate: z.string(), // YYYY-MM-DD
        endDate: z.string(), // YYYY-MM-DD
      }))
      .query(async ({ input }) => {
        const { spaceId, startDate, endDate } = input;
        
        // Get all reservations for the date range
        const reservations = await db.getSpaceReservationsForDateRange(spaceId, startDate, endDate);
        
        // Get all availability blocks (maintenance, holidays, etc.)
        const blocks = await db.getSpaceAvailabilityBlocks(spaceId, startDate, endDate);
        
        // Get operating hours
        const operatingHours = await db.getSpaceOperatingHours(spaceId);
        
        // Build booked dates array
        const bookedDates = reservations
          .filter(r => r.status !== "cancelled")
          .map(r => {
            const date = r.reservationDate;
            if (date instanceof Date) {
              return date.toISOString().split('T')[0];
            }
            return String(date);
          });
        
        // Build blocked dates array
        const blockedDates = blocks.map(b => {
          const date = b.startDate;
          if (date instanceof Date) {
            return {
              date: date.toISOString().split('T')[0],
              reason: b.reason || "利用不可",
            };
          }
          return {
            date: String(date),
            reason: b.reason || "利用不可",
          };
        });
        
        return {
          bookedDates,
          blockedDates,
          operatingHours,
        };
      }),
    list: publicProcedure.query(async () => {
      return db.getAllSpaces();
    }),
    
    getByCode: publicProcedure
      .input(z.object({ code: z.string() }))
      .query(async ({ input }) => {
        return db.getSpaceByCode(input.code);
      }),
  }),
});

export type AppRouter = typeof appRouter;
