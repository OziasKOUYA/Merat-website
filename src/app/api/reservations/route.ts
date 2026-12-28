import { NextResponse } from "next/server";
import { bookingSchema, fieldErrors } from "@/lib/schemas";
import { slotsFor } from "@/lib/repairs";
import { site } from "@/lib/site";
import { createEntry, makeRef, slotKey } from "@/lib/store";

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

  const ref = makeRef("REP");
  try {
    const entry = { ref, createdAt: new Date().toISOString(), status: "à confirmer", ...b };
    if (!(await createEntry("reservations", slotKey(b.date, b.time), entry))) {
      return NextResponse.json(
        { ok: false, errors: { time: "Ce créneau vient d'être réservé. Choisissez‑en un autre." } },
        { status: 409 },
      );
    }
  } catch (e) {
    console.error("[reservations] enregistrement impossible", e);
    return NextResponse.json(
      { ok: false, errors: { form: `Votre réservation n'a pas pu être enregistrée. Réessayez ou appelez‑nous au ${site.phone}.` } },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true, ref });
}
