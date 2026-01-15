import { Router, raw } from "express";
import Stripe from "stripe";
import { notifyOwner } from "../_core/notification";
import * as db from "../db";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2025-12-15.clover",
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";

export const stripeWebhookRouter = Router();

// Use raw body parser for webhook signature verification
stripeWebhookRouter.post(
  "/api/stripe/webhook",
  raw({ type: "application/json" }),
  async (req, res) => {
    const sig = req.headers["stripe-signature"];

    if (!sig) {
      console.error("[Stripe Webhook] No signature found");
      return res.status(400).send("No signature");
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
    } catch (err) {
      console.error("[Stripe Webhook] Signature verification failed:", err);
      return res.status(400).send(`Webhook Error: ${(err as Error).message}`);
    }

    // Handle test events
    if (event.id.startsWith("evt_test_")) {
      console.log("[Webhook] Test event detected, returning verification response");
      return res.json({ verified: true });
    }

    console.log(`[Stripe Webhook] Received event: ${event.type}`);

    try {
      switch (event.type) {
        case "checkout.session.completed": {
          const session = event.data.object as Stripe.Checkout.Session;
          await handleCheckoutCompleted(session);
          break;
        }
        case "payment_intent.succeeded": {
          const paymentIntent = event.data.object as Stripe.PaymentIntent;
          console.log(`[Stripe Webhook] Payment succeeded: ${paymentIntent.id}`);
          break;
        }
        case "payment_intent.payment_failed": {
          const paymentIntent = event.data.object as Stripe.PaymentIntent;
          console.log(`[Stripe Webhook] Payment failed: ${paymentIntent.id}`);
          break;
        }
        default:
          console.log(`[Stripe Webhook] Unhandled event type: ${event.type}`);
      }
    } catch (err) {
      console.error("[Stripe Webhook] Error processing event:", err);
      return res.status(500).send("Webhook processing error");
    }

    res.json({ received: true });
  }
);

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const metadata = session.metadata || {};
  const type = metadata.type;

  console.log(`[Stripe Webhook] Checkout completed: ${session.id}, type: ${type}`);

  if (type === "workshop") {
    // Workshop booking payment completed
    const workshopName = metadata.workshop_slug === "shippo-yaki" 
      ? "七宝焼き体験" 
      : metadata.workshop_slug === "etsuke" 
        ? "絵付け体験" 
        : "パート・ド・ヴェール体験";

    await notifyOwner({
      title: `【決済完了】${workshopName} - ${metadata.guest_name}様`,
      content: `工房体験の決済が完了しました。

体験: ${workshopName}
お名前: ${metadata.guest_name}
メール: ${metadata.guest_email}
電話: ${metadata.guest_phone || "未入力"}
日付: ${metadata.session_date}
時間: ${metadata.start_time}
人数: ${metadata.number_of_participants}名
決済ID: ${session.payment_intent}
金額: ¥${(session.amount_total || 0).toLocaleString()}`,
    });

    // Create booking record
    await db.createWorkshopBooking({
      sessionId: 1, // Placeholder
      guestName: metadata.guest_name,
      guestEmail: metadata.guest_email,
      guestPhone: metadata.guest_phone || null,
      numberOfParticipants: parseInt(metadata.number_of_participants) || 1,
      totalPrice: (session.amount_total || 0).toString(),
      status: "confirmed",
      paymentStatus: "paid",
      stripePaymentId: session.payment_intent as string,
    });
  } else if (type === "artwork") {
    // Artwork purchase completed
    await notifyOwner({
      title: `【作品購入】${metadata.artwork_title} - ${metadata.buyer_name}様`,
      content: `アート作品の購入が完了しました。

作品: ${metadata.artwork_title}
作品ID: ${metadata.artwork_id}
お名前: ${metadata.buyer_name}
メール: ${metadata.buyer_email}
決済ID: ${session.payment_intent}
金額: ¥${(session.amount_total || 0).toLocaleString()}`,
    });
  }
}
