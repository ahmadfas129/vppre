import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-02-25.clover",
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const plan = searchParams.get("plan");

    if (!plan) {
      return NextResponse.json(
        { message: "Plan is required" },
        { status: 400 }
      );
    }

    // Plan prices
    const planPrices: { [key: string]: number } = {
      price_starter: 19,
      price_professional: 49,
      price_enterprise: 99
    };

    const planNames: { [key: string]: string } = {
      price_starter: "Starter Plan",
      price_professional: "Professional Plan",
      price_enterprise: "Enterprise Plan"
    };

    const amount = planPrices[plan];
    const planName = planNames[plan];

    if (!amount || !planName) {
      return NextResponse.json(
        { message: "Invalid plan" },
        { status: 400 }
      );
    }

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: planName,
              description: `VPPRE ${planName} - Monthly Subscription`,
            },
            unit_amount: amount * 100, // Convert to cents
            recurring: {
              interval: "month",
            },
          },
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${process.env.NEXTAUTH_URL}/dashboard?success=true`,
      cancel_url: `${process.env.NEXTAUTH_URL}/pricing?canceled=true`,
      metadata: {
        plan: plan,
      },
    });

    return NextResponse.redirect(session.url!);
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
