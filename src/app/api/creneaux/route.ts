import { NextResponse } from "next/server";
import { listKeys, parseSlotKey } from "@/lib/store";

export const dynamic = "force-dynamic";

/** Renvoie les créneaux déjà réservés, sans aucune donnée personnelle. */
export async function GET() {
  const today = new Date().toISOString().slice(0, 10);
  try {
    const slots = (await listKeys("reservations")).map(parseSlotKey);
    return NextResponse.json({ taken: slots.filter((s) => s.date >= today).map((s) => `${s.date} ${s.time}`) });
  } catch (e) {
    // Le formulaire reste utilisable : un créneau déjà pris sera refusé à l'envoi.
    console.error("[creneaux] lecture impossible", e);
    return NextResponse.json({ taken: [] });
  }
}
