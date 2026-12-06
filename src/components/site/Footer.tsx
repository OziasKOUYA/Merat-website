import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";
import { Logo, LogoMark } from "./Logo";

const columns = [
  {
    title: "Boutique",
    links: [
      { href: "/boutique?famille=apple&categorie=iPhone", label: "iPhone, de l'iPhone 8 au Duo" },
      { href: "/boutique?famille=apple&categorie=iPad", label: "iPad" },
      { href: "/boutique?famille=apple&categorie=Mac", label: "Mac" },
      { href: "/boutique?famille=apple&categorie=Watch", label: "Apple Watch & AirPods" },
      { href: "/boutique?famille=samsung", label: "Samsung Galaxy" },
      { href: "/boutique?famille=gaming", label: "Consoles & manettes" },
      { href: "/boutique?famille=accessoires", label: "Accessoires" },
    ],
  },
  {
    title: "Atelier",
    links: [
      { href: "/reparation#services", label: "Micro‑soudure" },
      { href: "/reparation#services", label: "Remplacement d'écran" },
      { href: "/reparation#services", label: "Batterie & charge" },
      { href: "/gaming", label: "Réparation de consoles" },
      { href: "/reparation#reserver", label: "Prendre rendez‑vous" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-24 overflow-hidden bg-night-3 text-on-night">
      {/* fine bande aux couleurs du logo */}
      <div className="flex h-1.5" aria-hidden>
        <span className="flex-[6] bg-paper" />
        <span className="flex-[3] bg-night-2" />
        <span className="flex-1 bg-brand" />
      </div>

      <div className="container-x relative pt-16 sm:pt-20">
        {/* Bloc d'appel à l'action avec photo */}
        <div className="relative grid overflow-hidden rounded-4xl border border-line-dark bg-night-2/60 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative z-10 flex flex-col justify-center p-6 sm:p-12">
            <p className="eyebrow eyebrow-dark">Une panne, une envie ?</p>
            <h2 className="mt-4 max-w-xl text-3xl leading-[1.1] tracking-tight sm:text-[2.6rem]">
              Passez à la boutique ou écrivez‑nous, on vous répond dans l&apos;heure.
            </h2>
            <div className="mt-7 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
              <Link href="/reparation#reserver" className="btn btn-brand">
                <Icon name="calendar" size={18} /> Réserver un créneau
              </Link>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-line-dark">
                <Icon name="whatsapp" size={18} /> WhatsApp
              </a>
            </div>
          </div>
          <div className="relative hidden min-h-[22rem] lg:block">
            <Image
              src="/photos/iphone-main.webp"
              alt="iPhone tenu en main"
              fill
              sizes="35vw"
              className="object-cover object-top"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#2b2b2d] via-transparent to-transparent" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo dark />
            <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed text-[#b9b5ae]">
              Atelier de réparation et boutique high‑tech à {site.city}. Smartphones, tablettes, ordinateurs et consoles :
              on répare, on vend, on conseille.
            </p>
            <div className="mt-6 flex gap-2">
              {[
                { href: site.socials.facebook, icon: "facebook", label: "Facebook" },
                { href: site.socials.instagram, icon: "instagram", label: "Instagram" },
                { href: site.socials.tiktok, icon: "tiktok", label: "TikTok" },
                { href: `https://wa.me/${site.whatsapp}`, icon: "whatsapp", label: "WhatsApp" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line-dark text-[#d8d4cc] transition hover:border-brand hover:bg-brand hover:text-white"
                >
                  <Icon name={s.icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm uppercase tracking-[0.16em] text-[#8f8b84]">{col.title}</h3>
              <ul className="mt-4 space-y-2.5 text-[0.92rem] sm:mt-5 sm:space-y-3 sm:text-base">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="group inline-flex items-center gap-2 text-[#dedad2] transition hover:text-white">
                      <span className="h-px w-0 bg-brand transition-all duration-300 group-hover:w-3" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-sm uppercase tracking-[0.16em] text-[#8f8b84]">Nous trouver</h3>
            <ul className="mt-5 space-y-4 text-[#dedad2]">
              <li className="flex gap-3">
                <Icon name="location" size={19} className="mt-0.5 shrink-0 text-brand" />
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {site.street}, {site.city}, {site.country}
                </a>
              </li>
              <li className="flex gap-3">
                <Icon name="call" size={19} className="mt-0.5 shrink-0 text-brand" />
                <a href={`tel:${site.phoneHref}`} className="hover:text-white">{site.phone}</a>
              </li>
              <li className="flex gap-3">
                <Icon name="mail" size={19} className="mt-0.5 shrink-0 text-brand" />
                <a href={`mailto:${site.email}`} className="break-all hover:text-white">{site.email}</a>
              </li>
              <li className="flex gap-3">
                <Icon name="clock" size={19} className="mt-0.5 shrink-0 text-brand" />
                <span className="grid gap-1 text-sm">
                  {site.hours.map((h) => (
                    <span key={h.days} className="flex justify-between gap-4">
                      <span className="text-[#a9a59e]">{h.days}</span>
                      <span>{h.time}</span>
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-line-dark pb-28 pt-7 text-sm lg:pb-7 text-[#8f8b84] sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3">
            <LogoMark className="size-6" />© {year} {site.name} · {site.store}
          </p>
          <p>Apple, iPhone, PlayStation, Xbox et Samsung sont des marques de leurs propriétaires respectifs.</p>
        </div>
      </div>
    </footer>
  );
}
