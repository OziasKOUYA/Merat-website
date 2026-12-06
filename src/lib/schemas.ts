import { z } from "zod";

z.config(z.locales.fr());

const phone = z
  .string()
  .trim()
  .min(8, "Numéro trop court")
  .max(20, "Numéro trop long")
  .regex(/^[+\d][\d\s.-]+$/, "Numéro invalide");

export const orderSchema = z
  .object({
    name: z.string().trim().min(2, "Indiquez votre nom").max(80),
    phone,
    mode: z.enum(["retrait", "livraison"]),
    address: z.string().trim().max(200).optional().default(""),
    note: z.string().trim().max(500).optional().default(""),
    items: z
      .array(
        z.object({
          slug: z.string().min(1).max(80),
          variant: z.string().max(40).optional(),
          qty: z.number().int().min(1).max(10),
        }),
      )
      .min(1, "Votre panier est vide")
      .max(30),
  })
  .refine((o) => o.mode === "retrait" || (o.address ?? "").length >= 5, {
    message: "Indiquez l'adresse de livraison",
    path: ["address"],
  });

export type OrderInput = z.input<typeof orderSchema>;

export const bookingSchema = z
  .object({
    deviceType: z.string().min(1, "Choisissez un type d'appareil").max(30),
    brand: z.string().trim().min(1, "Choisissez la marque").max(40),
    model: z.string().trim().min(2, "Précisez le modèle").max(80),
    problems: z.array(z.string().max(40)).min(1, "Sélectionnez au moins une panne").max(10),
    description: z.string().trim().max(1000).optional().default(""),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choisissez une date"),
    time: z.string().regex(/^\d{2}:\d{2}$/, "Choisissez un créneau"),
    place: z.enum(["atelier", "domicile"]),
    address: z.string().trim().max(200).optional().default(""),
    name: z.string().trim().min(2, "Indiquez votre nom").max(80),
    phone,
    email: z.union([z.literal(""), z.string().trim().email("E‑mail invalide")]).optional().default(""),
  })
  .refine((b) => b.place === "atelier" || (b.address ?? "").length >= 5, {
    message: "Indiquez l'adresse d'intervention",
    path: ["address"],
  });

export type BookingInput = z.input<typeof bookingSchema>;

export const fieldErrors = (error: z.ZodError) => {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
};
