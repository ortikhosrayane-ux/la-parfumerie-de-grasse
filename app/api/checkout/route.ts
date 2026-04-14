import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "", {
  apiVersion: "2026-03-25.dahlia",
});

interface LineItem {
  ref: string;
  nom: string;
  marque: string;
  quantite: number;
  prix: number;
}

export async function POST(req: NextRequest) {
  try {
    const { items, fraisPort }: { items: LineItem[]; fraisPort: number } =
      await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Panier vide" }, { status: 400 });
    }

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

    const lineItems = [
      ...items.map((item) => ({
        price_data: {
          currency: "eur" as const,
          product_data: {
            name: `${item.nom} (inspiré de ${item.marque})`,
            description: `Flacon vaporisateur 100 ml — Réf. #${item.ref}`,
          },
          unit_amount: Math.round(item.prix * 100),
        },
        quantity: item.quantite,
      })),
      ...(fraisPort > 0
        ? [
            {
              price_data: {
                currency: "eur" as const,
                product_data: {
                  name: "Frais de livraison",
                  description: "Livraison suivie",
                },
                unit_amount: Math.round(fraisPort * 100),
              },
              quantity: 1,
            },
          ]
        : []),
    ];

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      billing_address_collection: "required",
      shipping_address_collection: {
        allowed_countries: ["FR", "BE", "CH", "LU", "MC"],
      },
      phone_number_collection: { enabled: true },
      success_url: `${siteUrl}/commande-confirmee?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/panier`,
      locale: "fr",
      metadata: {
        source: "VPS DIRECT",
      },
      custom_text: {
        submit: {
          message:
            "En commandant, vous acceptez nos CGV. Tous nos parfums sont des créations inspirées de grandes marques.",
        },
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe error:", err);
    return NextResponse.json(
      { error: "Erreur lors de la création de la session de paiement" },
      { status: 500 }
    );
  }
}
