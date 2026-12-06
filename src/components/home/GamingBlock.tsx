import Link from "next/link";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { LogoLoop } from "@/components/reactbits/LogoLoop";
import { ScrollReveal } from "@/components/reactbits/ScrollReveal";
import { ShinyText } from "@/components/reactbits/ShinyText";
import { Icon, type IconName } from "@/components/ui/Icon";

export const gamingServices: { icon: IconName; title: string; text: string }[] = [
  { icon: "hdmi", title: "Port HDMI", text: "Plus d'image ? Remplacement du port et contrôle de la puce vidéo." },
  { icon: "settings", title: "Surchauffe & bruit", text: "Nettoyage complet, pâte thermique neuve, ventilateur vérifié." },
  { icon: "disc", title: "Lecteur de disque", text: "Lentille, moteur ou nappe : votre console relit vos jeux." },
  { icon: "gamepad", title: "Manettes", text: "Joysticks qui dérivent, boutons, gâchettes et batteries." },
  { icon: "sparkles", title: "Jeux & comptes en ligne", text: "Installation de jeux, configuration des comptes PSN / Xbox, mises à jour." },
  { icon: "chip", title: "Carte mère", text: "Console qui ne s'allume plus : diagnostic et micro‑soudure." },
];

const platforms = ["PlayStation 2", "PlayStation 3", "PlayStation 4", "PlayStation 5", "PSP", "Xbox 360", "Xbox One", "Xbox Series", "Nintendo Switch"];

export function GamingBlock({ showProducts = true }: { showProducts?: boolean }) {
  const consoles = products.filter((p) => p.family === "gaming" && p.art !== "controller").slice(0, 3);
  return (
    <section id="gaming" className="py-12 sm:py-32" aria-labelledby="gaming-title">
      <div className="container-x max-sm:px-3">
        <div className="relative overflow-hidden rounded-[1.8rem] bg-night px-5 py-12 sm:rounded-[2.2rem] text-on-night sm:px-12 sm:py-20">
          <div aria-hidden className="absolute -right-40 -top-40 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(238,80,20,0.14),transparent_65%)]" />
          <div className="relative grid gap-10 sm:gap-14 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="eyebrow eyebrow-dark">
                <ShinyText text="Gaming · PS2 à PS5, Xbox, Switch" dark />
              </p>
              <h2 id="gaming-title" className="mt-5 text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.04] tracking-[-0.035em]">
                Votre console reprend la partie.
              </h2>
              <ScrollReveal
                className="mt-6 max-w-lg text-lg leading-relaxed text-[#cfcbc3]"
                text="Des anciennes PlayStation 2 aux dernières PS5 et Xbox Series, on répare, on entretient et on prépare vos consoles pour jouer en ligne sans souci."
                accentWords={["répare", "entretient"]}
              />
              <div className="mt-7 flex flex-wrap gap-2.5 sm:mt-9 sm:gap-3">
                <Link href="/reparation?appareil=console#reserver" className="btn btn-brand">
                  <Icon name="calendar" size={18} /> Réparer ma console
                </Link>
                <Link href="/gaming" className="btn btn-line-dark">
                  L&apos;univers gaming <Icon name="right" size={17} />
                </Link>
              </div>
            </div>

            <ul className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {gamingServices.map((s) => (
                <li key={s.title} className="rounded-2xl border border-line-dark bg-night-2/70 p-4 transition-colors sm:p-5 duration-500 hover:border-[#5a5a5e]">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-night-3 text-brand sm:size-10">
                    <Icon name={s.icon} size={19} />
                  </span>
                  <h3 className="mt-3 text-[0.95rem] leading-snug sm:mt-4 sm:text-[1.05rem]">{s.title}</h3>
                  <p className="mt-1 text-[0.78rem] leading-snug text-[#a9a59e] sm:mt-1.5 sm:text-sm sm:leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <LogoLoop
            className="relative mt-10 border-t sm:mt-16 border-line-dark pt-8"
            duration={38}
            items={platforms.map((p) => (
              <span key={p} className="flex items-center gap-3 text-xl text-[#8f8b84]">
                <Icon name="gamepad" size={18} className="text-brand/70" /> {p}
              </span>
            ))}
          />

          {showProducts && (
            <div className="rail rail-inset relative mt-10 grid gap-3 [--rail-w:66%] sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
              {consoles.map((p) => (
                <ProductCard key={p.slug} product={p} dark />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
