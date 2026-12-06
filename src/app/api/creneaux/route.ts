import { NextResponse } from "next/server";
import { readCollection } from "@/lib/store";

export const dynamic = "force-dynamic";

/** Renvoie les créneaux déjà réservés, sans aucune donnée personnelle. */
export async function GET() {
  const list = await readCollection<{ date: string; time: string }>("reservations");
  const today = new Date().toISOString().slice(0, 10);
  const taken = list.filter((r) => r.date >= today).map((r) => `${r.date} ${r.time}`);
  return NextResponse.json({ taken });
}
