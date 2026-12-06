"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { deviceTypes, nextOpenDays, problems, slotsFor } from "@/lib/repairs";
import { bookingSchema, fieldErrors } from "@/lib/schemas";
import { cn, dateLong, fcfa } from "@/lib/format";
import { site, whatsappLink } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";
import { Field } from "@/components/shop/CartView";
import { DatePicker } from "./DatePicker";

type State = {
  deviceType: string;
  brand: string;
  model: string;
  problems: string[];
  description: string;
  date: string;
  time: string;
  place: "atelier" | "domicile";
  address: string;
  name: string;
  phone: string;
  email: string;
};

function Step({ n, title, children, done }: { n: number; title: string; children: React.ReactNode; done?: boolean }) {
  return (
    <fieldset className="relative min-w-0 border-t border-line pt-8 first:border-t-0 first:pt-0">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-center gap-3" aria-hidden>
        <span
          className={cn(
            "flex size-8 items-center justify-center rounded-full text-sm transition-colors duration-500",
            done ? "bg-ink text-paper" : "border border-line text-muted",
          )}
        >
          {done ? <Icon name="tick" size={15} /> : n}
        </span>
        <p className="text-xl tracking-tight">{title}</p>
      </div>
      <div className="mt-6">{children}</div>
    </fieldset>
  );
}

export function BookingForm() {
  const params = useSearchParams();
  const preset = params.get("appareil");
  const [s, setS] = useState<State>({
    deviceType: deviceTypes.some((d) => d.id === preset) ? (preset as string) : "",
    brand: "",
    model: "",
    problems: [],
    description: "",
    date: "",
    time: "",
    place: "atelier",
    address: "",
    name: "",
    phone: "",
    email: "",
  });
  const [taken, setTaken] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  const set = <K extends keyof State>(k: K, v: State[K]) => setS((prev) => ({ ...prev, [k]: v }));

  useEffect(() => {
    const d = nextOpenDays(1);
    setS((prev) => ({ ...prev, date: prev.date || d[0] }));
    fetch("/api/creneaux")
      .then((r) => r.json())
      .then((j) => setTaken(j.taken ?? []))
      .catch(() => {});
  }, []);

  const device = deviceTypes.find((d) => d.id === s.deviceType);
  const slots = s.date ? slotsFor(s.date) : [];
  const now = new Date();
  const todayIso = now.toISOString().slice(0, 10);
  const nowMins = now.getUTCHours() * 60 + now.getUTCMinutes();
  const isUnavailable = (time: string) => {
    if (taken.includes(`${s.date} ${time}`)) return true;
    if (s.date === todayIso) {
      const [h, m] = time.split(":").map(Number);
      return h * 60 + m < nowMins + 45;
    }
    return false;
  };

  const progress = useMemo(() => {
    let n = 0;
    if (s.deviceType && s.brand && s.model.length > 1) n++;
    if (s.problems.length) n++;
    if (s.date && s.time) n++;
    if (s.name.length > 1 && s.phone.length > 7) n++;
    return n;
  }, [s]);

  const toggleProblem = (p: string) =>
    set("problems", s.problems.includes(p) ? s.problems.filter((x) => x !== p) : [...s.problems, p].slice(0, 10));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const check = bookingSchema.safeParse(s);
    if (!check.success) {
      const errs = fieldErrors(check.error);
      setErrors(errs);
      const first = Object.keys(errs)[0];
      document.querySelector(`[data-field="${first}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setErrors({});
    setSending(true);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(s),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrors(data.errors ?? { form: "La réservation n'a pas pu être envoyée." });
        if (res.status === 409) setTaken((t) => [...t, `${s.date} ${s.time}`]);
        return;
      }
      setDone(data.ref);
    } catch {
      setErrors({ form: "Connexion impossible. Vérifiez votre réseau et réessayez." });
    } finally {
      setSending(false);
    }
  };

  if (done) {
    const msg = `Bonjour Merat, je confirme ma réservation ${done} : ${device?.label} ${s.brand} ${s.model} (${s.problems.join(", ")}) le ${dateLong(
      s.date,
    )} à ${s.time}${s.place === "domicile" ? `, à domicile : ${s.address}` : ", à l'atelier"}. ${s.name}`;
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[2rem] border border-line/80 bg-card p-8 text-center sm:p-14"
      >
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-brand-soft text-brand">
          <Icon name="check" size={30} />
        </span>
        <h3 className="mt-6 text-3xl tracking-tight">C&apos;est noté, {s.name.split(" ")[0]} !</h3>
        <p className="mt-3 text-muted">
          Rendez‑vous <span className="text-ink">{dateLong(s.date)} à {s.time}</span> · référence{" "}
          <span className="text-ink">{done}</span>
        </p>
        <p className="mx-auto mt-4 max-w-md text-muted">
          Un technicien vous appelle pour confirmer le créneau. Pensez à sauvegarder vos données et à apporter le
          chargeur si l&apos;appareil ne s&apos;allume plus.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer" className="btn btn-brand">
            <Icon name="whatsapp" size={18} /> Confirmer sur WhatsApp
          </a>
          <Link href="/" className="btn btn-line">
            Retour à l&apos;accueil
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-8 lg:grid-cols-[1.45fr_1fr]">
      <div className="min-w-0 space-y-10 rounded-[2rem] border border-line/80 bg-card p-6 sm:p-10">
        <Step n={1} title="Votre appareil" done={progress >= 1}>
          <div data-field="deviceType" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {deviceTypes.map((d) => (
              <button
                key={d.id}
                type="button"
                aria-pressed={s.deviceType === d.id}
                onClick={() => setS((prev) => ({ ...prev, deviceType: d.id, brand: d.brands.length === 1 ? d.brands[0] : "" }))}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-300",
                  s.deviceType === d.id ? "border-ink bg-ink text-paper" : "border-line bg-paper/50 hover:border-faint",
                )}
              >
                <Icon name={d.icon} size={22} className={s.deviceType === d.id ? "text-brand" : "text-muted"} />
                <span className="text-[0.95rem]">{d.label}</span>
              </button>
            ))}
          </div>
          {errors.deviceType && <p className="mt-2 text-sm text-brand-deep">{errors.deviceType}</p>}

          <AnimatePresence initial={false}>
            {device && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-6">
                  <p className="mb-3 text-sm text-ink-2">Marque</p>
                  <div data-field="brand" className="flex flex-wrap gap-2">
                    {device.brands.map((b) => (
                      <button key={b} type="button" aria-pressed={s.brand === b} onClick={() => set("brand", b)} className="chip">
                        {b}
                      </button>
                    ))}
                  </div>
                  {errors.brand && <p className="mt-2 text-sm text-brand-deep">{errors.brand}</p>}
                  <div className="mt-5" data-field="model">
                    <Field label="Modèle exact" error={errors.model}>
                      <input
                        className="field"
                        value={s.model}
                        aria-invalid={!!errors.model}
                        onChange={(e) => set("model", e.target.value)}
                        placeholder={
                          s.deviceType === "console" ? "Ex. PS4 Slim, Xbox One S…" : s.deviceType === "ordinateur" ? "Ex. MacBook Air M1…" : "Ex. iPhone 13 Pro, Galaxy A54…"
                        }
                      />
                    </Field>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Step>

        <Step n={2} title="La panne" done={progress >= 2}>
          <div data-field="problems" className="flex flex-wrap gap-2">
            {problems.map((p) => (
              <button key={p} type="button" aria-pressed={s.problems.includes(p)} onClick={() => toggleProblem(p)} className="chip">
                {s.problems.includes(p) && <Icon name="tick" size={14} />}
                {p}
              </button>
            ))}
          </div>
          {errors.problems && <p className="mt-2 text-sm text-brand-deep">{errors.problems}</p>}
          <div className="mt-5">
            <Field label="Décrivez ce qui se passe (facultatif)">
              <textarea
                className="field"
                value={s.description}
                onChange={(e) => set("description", e.target.value)}
                placeholder="Depuis quand, après une chute, l'écran s'allume‑t‑il encore…"
                maxLength={1000}
              />
            </Field>
          </div>
        </Step>

        <Step n={3} title="Le créneau" done={progress >= 3}>
          <div role="radiogroup" aria-label="Lieu" className="grid grid-cols-2 gap-2">
            {(
              [
                ["atelier", "store", "À l'atelier", "Dépôt en boutique"],
                ["domicile", "home", "À domicile", `Déplacement ${fcfa(site.homeVisitFee)}`],
              ] as const
            ).map(([id, icon, label, hint]) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={s.place === id}
                onClick={() => set("place", id)}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border p-4 text-left transition",
                  s.place === id ? "border-ink bg-paper" : "border-line hover:border-faint",
                )}
              >
                <Icon name={icon} size={22} className={s.place === id ? "text-brand" : "text-muted"} />
                <span>
                  <span className="block text-[0.95rem]">{label}</span>
                  <span className="block text-xs text-muted">{hint}</span>
                </span>
              </button>
            ))}
          </div>
          <AnimatePresence initial={false}>
            {s.place === "domicile" && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="pt-4" data-field="address">
                  <Field label={`Adresse d'intervention à ${site.city}`} error={errors.address}>
                    <input className="field" value={s.address} aria-invalid={!!errors.address} onChange={(e) => set("address", e.target.value)} placeholder="Quartier, rue, repère" />
                  </Field>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-7 grid gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:grid-cols-1 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            <div className="min-w-0">
              <p className="mb-3 text-sm text-ink-2">Date</p>
              <DatePicker
                value={s.date}
                onChange={(d) => setS((prev) => ({ ...prev, date: d, time: "" }))}
                isFull={(d) => slotsFor(d).every((t) => taken.includes(`${d} ${t}`))}
              />
            </div>
            <div className="min-w-0">
              <p className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 text-sm text-ink-2">
                Heure
                {s.date && <span className="text-xs first-letter:uppercase text-muted">{dateLong(s.date)}</span>}
              </p>
              <div data-field="time" className="grid grid-cols-[repeat(auto-fill,minmax(4.6rem,1fr))] gap-2">
                {slots.map((t) => {
                  const off = isUnavailable(t);
                  return (
                    <button
                      key={t}
                      type="button"
                      disabled={off}
                      aria-pressed={s.time === t}
                      onClick={() => set("time", t)}
                      className={cn(
                        "h-11 rounded-xl border text-sm tabular-nums transition-all duration-300",
                        s.time === t ? "border-brand bg-brand text-white" : "border-line bg-card hover:border-ink",
                        off && "cursor-not-allowed border-dashed text-faint line-through opacity-60 hover:border-line",
                      )}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
              {slots.length > 0 && slots.every(isUnavailable) && (
                <p className="mt-3 text-sm text-muted">Plus de créneau ce jour‑là : choisissez une autre date.</p>
              )}
              <p className="mt-4 flex items-center gap-2 text-xs text-muted">
                <Icon name="clock" size={14} /> Durée moyenne d&apos;un dépôt : 10 minutes.
              </p>
            </div>
          </div>
          {errors.time && <p className="mt-2 text-sm text-brand-deep">{errors.time}</p>}
          {errors.date && <p className="mt-2 text-sm text-brand-deep">{errors.date}</p>}
        </Step>

        <Step n={4} title="Vos coordonnées" done={progress >= 4}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div data-field="name">
              <Field label="Nom complet" error={errors.name}>
                <input className="field" autoComplete="name" value={s.name} aria-invalid={!!errors.name} onChange={(e) => set("name", e.target.value)} />
              </Field>
            </div>
            <div data-field="phone">
              <Field label="Téléphone / WhatsApp" error={errors.phone}>
                <input className="field" type="tel" autoComplete="tel" placeholder="+228 …" value={s.phone} aria-invalid={!!errors.phone} onChange={(e) => set("phone", e.target.value)} />
              </Field>
            </div>
            <div className="sm:col-span-2" data-field="email">
              <Field label="E‑mail (facultatif)" error={errors.email}>
                <input className="field" type="email" autoComplete="email" value={s.email} aria-invalid={!!errors.email} onChange={(e) => set("email", e.target.value)} />
              </Field>
            </div>
          </div>
        </Step>
      </div>

      {/* Récapitulatif */}
      <aside className="h-fit rounded-[2rem] bg-night p-6 text-on-night sm:p-8 lg:sticky lg:top-28">
        <p className="eyebrow eyebrow-dark">Récapitulatif</p>
        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-night-2">
          <motion.div className="h-full rounded-full bg-brand" animate={{ width: `${(progress / 4) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
        </div>
        <dl className="mt-6 space-y-4 text-sm">
          {[
            ["phone", "Appareil", [device?.label, s.brand, s.model].filter(Boolean).join(" · ") || "—"],
            ["wrench", "Panne", s.problems.join(", ") || "—"],
            ["calendar", "Créneau", s.date && s.time ? `${dateLong(s.date)} à ${s.time}` : "—"],
            ["location", "Lieu", s.place === "atelier" ? `Atelier Merat, ${site.city}` : s.address || "À domicile"],
          ].map(([icon, label, value]) => (
            <div key={label} className="flex gap-3">
              <Icon name={icon} size={18} className="mt-0.5 shrink-0 text-brand" />
              <div className="min-w-0">
                <dt className="text-[#8f8b84]">{label}</dt>
                <dd className="mt-0.5 break-words first-letter:uppercase">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
        <ul className="mt-7 space-y-2 border-t border-line-dark pt-6 text-sm text-[#b9b5ae]">
          <li className="flex gap-2"><Icon name="tick" size={16} className="mt-0.5 text-brand" /> Diagnostic et devis gratuits</li>
          <li className="flex gap-2"><Icon name="tick" size={16} className="mt-0.5 text-brand" /> Aucun paiement à la réservation</li>
          <li className="flex gap-2"><Icon name="tick" size={16} className="mt-0.5 text-brand" /> Annulation libre par WhatsApp</li>
        </ul>
        {errors.form && (
          <p role="alert" className="mt-5 rounded-xl bg-brand/15 px-4 py-3 text-sm text-[#ffb08f]">
            {errors.form}
          </p>
        )}
        <button type="submit" disabled={sending} className="btn btn-brand mt-7 w-full disabled:opacity-60">
          {sending ? "Envoi…" : "Confirmer le rendez‑vous"}
        </button>
      </aside>
    </form>
  );
}
