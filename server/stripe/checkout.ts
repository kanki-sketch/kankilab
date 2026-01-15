import Stripe from "stripe";
import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { getWorkshopBySlug, WORKSHOP_PRODUCTS } from "./products";

// Initialize Stripe with secret key
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2025-12-15.clover",
});

export const stripeRouter = router({
  // Create checkout session for workshop booking
  createWorkshopCheckout: publicProcedure
    .input(z.object({
      workshopSlug: z.string(),
      numberOfParticipants: z.number().min(1).max(10),
      sessionDate: z.string(),
      startTime: z.string(),
      guestName: z.string().min(1),
      guestEmail: z.string().email(),
      guestPhone: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const workshop = getWorkshopBySlug(input.workshopSlug);
      if (!workshop) {
        throw new Error("ワークショップが見つかりません");
      }

      const totalPrice = workshop.priceJpy * input.numberOfParticipants;
      const origin = ctx.req.headers.origin || "https://kankilab.com";

      // Create checkout session
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "jpy",
              product_data: {
                name: workshop.nameJa,
                description: `${input.sessionDate} ${input.startTime}〜 / ${input.numberOfParticipants}名様`,
              },
              unit_amount: workshop.priceJpy,
            },
            quantity: input.numberOfParticipants,
          },
        ],
        mode: "payment",
        success_url: `${origin}/workshops/${input.workshopSlug}?success=true&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/workshops/${input.workshopSlug}?cancelled=true`,
        customer_email: input.guestEmail,
        allow_promotion_codes: true,
        metadata: {
          type: "workshop",
          workshop_slug: input.workshopSlug,
          session_date: input.sessionDate,
          start_time: input.startTime,
          guest_name: input.guestName,
          guest_email: input.guestEmail,
          guest_phone: input.guestPhone || "",
          number_of_participants: input.numberOfParticipants.toString(),
          user_id: ctx.user?.id?.toString() || "",
        },
        client_reference_id: ctx.user?.id?.toString() || `guest_${Date.now()}`,
      });

      return { checkoutUrl: session.url };
    }),

  // Create checkout session for artwork purchase
  createArtworkCheckout: publicProcedure
    .input(z.object({
      artworkId: z.number(),
      artworkTitle: z.string(),
      price: z.number(),
      buyerName: z.string().min(1),
      buyerEmail: z.string().email(),
    }))
    .mutation(async ({ input, ctx }) => {
      const origin = ctx.req.headers.origin || "https://kankilab.com";

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "jpy",
              product_data: {
                name: input.artworkTitle,
                description: "アート作品購入",
              },
              unit_amount: input.price,
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        success_url: `${origin}/gallery/${input.artworkId}?success=true&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/gallery/${input.artworkId}?cancelled=true`,
        customer_email: input.buyerEmail,
        allow_promotion_codes: true,
        metadata: {
          type: "artwork",
          artwork_id: input.artworkId.toString(),
          artwork_title: input.artworkTitle,
          buyer_name: input.buyerName,
          buyer_email: input.buyerEmail,
          user_id: ctx.user?.id?.toString() || "",
        },
        client_reference_id: ctx.user?.id?.toString() || `guest_${Date.now()}`,
      });

      return { checkoutUrl: session.url };
    }),

  // Get payment history for authenticated user
  getPaymentHistory: protectedProcedure.query(async ({ ctx }) => {
    // In production, you would fetch from Stripe using customer ID
    // For now, return empty array as we don't have customer linking yet
    return [];
  }),
});
