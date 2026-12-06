"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "./CartProvider";
import { getProduct } from "@/lib/products";
import { fcfa, cn } from "@/lib/format";
import { site, whatsappLink } from "@/lib/site";
import { orderSchema, fieldErrors } from "@/lib/schemas";
import { ProductVisual } from "./DeviceArt";
import { Icon } from "@/components/ui/Icon";

type Done = { ref: string; total: number; summary: string };

export function CartView() {
  const { items, ready, subtotal, setQty, remove, clear, unitPrice } = useCart();
  const [mode, setMode] = useState<"retrait" | "livraison">("retrait");
  const [form, setForm] = useState({ name: "", phone: "", address: "", note: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<Done | null>(null);

  const delivery = mode === "livraison" ? site.deliveryFee : 0;
  const total = subtotal + delivery;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...form, mode, items };
    const check = orderSchema.safeParse(payload);
    if (!check.success) {
      setErrors(fieldErrors(check.error));
      return;
    }
    setErrors({});
    setSending(true);
    try {
      const res = await fetch("/api/commandes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrors(data.errors ?? { form: "La commande n'a pas pu être envoyée. Réessayez." });
        return;
      }
      const lines = items
        .map((i) => `• ${i.qty} × ${getProduct(i.slug)?.name}${i.variant ? ` (${i.variant})` : ""}`)
        .join("\n");
      const summary = `Bonjour Merat, voici ma commande ${data.ref} :\n${lines}\nTotal : ${fcfa(data.total)}\n${
        mode === "livraison" ? `Livraison : ${form.address}` : "Retrait en boutique"
      }\nNom : ${form.name} · ${form.phone}`;
      setDone({ ref: data.ref, total: data.total, summary });
      clear();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setErrors({ form: "Connexion impossible. Vérifiez votre réseau et réessayez." });
    } finally {
      setSending(false);
    }
  };

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-2xl rounded-[2rem] border border-line/80 bg-card p-8 text-center sm:p-14"
      >
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-brand-soft text-brand">
          <Icon name="check" size={30} />
        </span>
        <h2 className="mt-6 text-3xl tracking-tight">Commande envoyée, merci !</h2>
        <p className="mt-3 text-muted">
          Référence <span className="text-ink">{done.ref}</span> · {fcfa(done.total)}
        </p>
        <p className="mx-auto mt-4 max-w-md text-muted">
          Nous vous appelons très vite pour confirmer la disponibilité. Pour aller plus vite, envoyez aussi le récapitulatif
          sur WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={whatsappLink(done.summary)} target="_blank" rel="noopener noreferrer" className="btn btn-brand">
            <Icon name="whatsapp" size={18} /> Envoyer sur WhatsApp
          </a>
          <Link href="/boutique" className="btn btn-line">
            Continuer mes achats
          </Link>
        </div>
      </motion.div>
    );
  }

  if (!ready) return <div className="h-80" />;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-[2rem] border border-dashed border-line p-12 text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-paper-2">
          <Icon name="bag" size={24} />
        </span>
        <h2 className="mt-5 text-2xl tracking-tight">Votre panier est vide</h2>
        <p className="mt-2 text-muted">Découvrez nos iPhone, Samsung et consoles.</p>
        <Link href="/boutique" className="btn btn-ink mt-7">
          Aller à la boutique <Icon name="right" size={17} />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr]">
      {/* Articles */}
      <div>
        <ul className="divide-y divide-line border-y border-line">
          <AnimatePresence initial={false}>
            {items.map((item) => {
              const p = getProduct(item.slug);
              if (!p) return null;
              return (
                <motion.li
                  key={`${item.slug}-${item.variant}`}
                  layout
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center gap-4 overflow-hidden py-5"
                >
                  <Link href={`/boutique/${p.slug}`} className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-card p-2">
                    <ProductVisual product={p} sizes="96px" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link href={`/boutique/${p.slug}`} className="block truncate text-lg hover:text-brand">
                      {p.name}
                    </Link>
                    <p className="text-sm text-muted">
                      {[item.variant, p.condition].filter(Boolean).join(" · ")}
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex h-9 items-center rounded-full border border-line bg-card">
                        <button
                          type="button"
                          aria-label="Diminuer"
                          onClick={() => setQty(item.slug, item.variant, item.qty - 1)}
                          className="inline-flex size-9 items-center justify-center text-muted hover:text-ink"
                        >
                          <Icon name="minus" size={14} />
                        </button>
                        <span className="w-5 text-center text-sm">{item.qty}</span>
                        <button
                          type="button"
                          aria-label="Augmenter"
                          onClick={() => setQty(item.slug, item.variant, item.qty + 1)}
                          className="inline-flex size-9 items-center justify-center text-muted hover:text-ink"
                        >
                          <Icon name="add" size={14} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(item.slug, item.variant)}
                        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-brand"
                      >
                        <Icon name="trash" size={15} /> Retirer
                      </button>
                    </div>
                  </div>
                  <p className="shrink-0 text-right" style={{ fontWeight: 500 }}>
                    {fcfa(unitPrice(item) * item.qty)}
                  </p>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
        <Link href="/boutique" className="mt-6 inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
          <Icon name="left" size={15} /> Continuer mes achats
        </Link>
      </div>

      {/* Validation */}
      <form onSubmit={submit} noValidate className="h-fit rounded-[2rem] border border-line/80 bg-card p-6 sm:p-8 lg:sticky lg:top-28">
        <h2 className="text-2xl tracking-tight">Finaliser la commande</h2>
        <p className="mt-1 text-sm text-muted">Aucun paiement en ligne : vous réglez au retrait ou à la livraison.</p>

        <div role="radiogroup" aria-label="Mode de réception" className="mt-6 grid grid-cols-2 gap-2">
          {(
            [
              ["retrait", "store", "Retrait en boutique", "Gratuit"],
              ["livraison", "truck", `Livraison ${site.city}`, fcfa(site.deliveryFee)],
            ] as const
          ).map(([id, icon, label, price]) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={mode === id}
              onClick={() => setMode(id)}
              className={cn(
                "flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition",
                mode === id ? "border-ink bg-paper" : "border-line hover:border-faint",
              )}
            >
              <Icon name={icon} size={20} className={mode === id ? "text-brand" : "text-muted"} />
              <span className="text-sm">{label}</span>
              <span className="text-xs text-muted">{price}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4">
          <Field label="Nom complet" error={errors.name}>
            <input
              className="field"
              autoComplete="name"
              value={form.name}
              aria-invalid={!!errors.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </Field>
          <Field label="Téléphone (WhatsApp de préférence)" error={errors.phone}>
            <input
              className="field"
              type="tel"
              autoComplete="tel"
              placeholder="+228 …"
              value={form.phone}
              aria-invalid={!!errors.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </Field>
          <AnimatePresence initial={false}>
            {mode === "livraison" && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <Field label="Adresse de livraison (quartier, repère)" error={errors.address}>
                  <input
                    className="field"
                    autoComplete="street-address"
                    value={form.address}
                    aria-invalid={!!errors.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                  />
                </Field>
              </motion.div>
            )}
          </AnimatePresence>
          <Field label="Note (facultatif)">
            <textarea
              className="field min-h-20"
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              placeholder="Couleur souhaitée, heure de passage…"
            />
          </Field>
        </div>

        <dl className="mt-6 space-y-2 border-t border-line pt-5 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Sous‑total</dt>
            <dd>{fcfa(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">{mode === "livraison" ? "Livraison" : "Retrait en boutique"}</dt>
            <dd>{delivery ? fcfa(delivery) : "Gratuit"}</dd>
          </div>
          <div className="flex justify-between border-t border-line pt-3 text-lg">
            <dt>Total</dt>
            <dd style={{ fontWeight: 500 }}>{fcfa(total)}</dd>
          </div>
        </dl>

        {(errors.form || errors.items) && (
          <p role="alert" className="mt-4 rounded-xl bg-brand-soft px-4 py-3 text-sm text-brand-deep">
            {errors.form ?? errors.items}
          </p>
        )}

        <button type="submit" disabled={sending} className="btn btn-brand mt-6 w-full disabled:opacity-60">
          {sending ? "Envoi…" : "Valider ma commande"}
        </button>
      </form>
    </div>
  );
}

export function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-ink-2">{label}</span>
      {children}
      {error && (
        <span role="alert" className="mt-1.5 block text-sm text-brand-deep">
          {error}
        </span>
      )}
    </label>
  );
}
