import { NextResponse } from "next/server";
import { bookingSchema, fieldErrors } from "@/lib/schemas";
import { slotsFor } from "@/lib/repairs";
import { appendToCollection, makeRef, readCollection } from "@/lib/store";

type Stored = { date: string; time: string };

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, errors: fieldErrors(parsed.error) }, { status: 400 });
  }
  const b = parsed.data;

  const today = new Date().toISOString().slice(0, 10);
  if (b.date < today || !slotsFor(b.date).includes(b.time)) {
    return NextResponse.json({ ok: false, errors: { time: "Ce créneau n'est pas disponible." } }, { status: 400 });
  }
  const existing = await readCollection<Stored>("reservations");
  if (existing.some((r) => r.date === b.date && r.time === b.time)) {
    return NextResponse.json(
      { ok: false, errors: { time: "Ce créneau vient d'être réservé. Choisissez‑en un autre." } },
      { status: 409 },
    );
  }

  const ref = makeRef("REP");
  try {
    await appendToCollection("reservations", { ref, createdAt: new Date().toISOString(), status: "à confirmer", ...b });
  } catch (e) {
    console.error("[reservations] enregistrement impossible", e);
  }
  return NextResponse.json({ ok: true, ref });
}
