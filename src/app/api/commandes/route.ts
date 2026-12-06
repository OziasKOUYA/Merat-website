import { NextResponse } from "next/server";
import { orderSchema, fieldErrors } from "@/lib/schemas";
import { getProduct } from "@/lib/products";
import { site } from "@/lib/site";
import { appendToCollection, makeRef } from "@/lib/store";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, errors: fieldErrors(parsed.error) }, { status: 400 });
  }
  const order = parsed.data;

  // Les prix sont recalculés côté serveur : on ne fait jamais confiance au navigateur.
  const lines = [];
  for (const item of order.items) {
    const product = getProduct(item.slug);
    if (!product) {
      return NextResponse.json({ ok: false, errors: { items: "Un article n'existe plus." } }, { status: 400 });
    }
    const variant = product.variants?.find((v) => v.label === item.variant);
    const unit = variant?.price ?? product.price;
    lines.push({ slug: product.slug, name: product.name, variant: variant?.label, qty: item.qty, unit, total: unit * item.qty });
  }
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const delivery = order.mode === "livraison" ? site.deliveryFee : 0;
  const ref = makeRef("CMD");

  try {
    await appendToCollection("commandes", {
      ref,
      createdAt: new Date().toISOString(),
      customer: { name: order.name, phone: order.phone },
      mode: order.mode,
      address: order.address,
      note: order.note,
      lines,
      subtotal,
      delivery,
      total: subtotal + delivery,
      status: "nouvelle",
    });
  } catch (e) {
    console.error("[commandes] enregistrement impossible", e);
  }

  return NextResponse.json({ ok: true, ref, lines, subtotal, delivery, total: subtotal + delivery });
}
