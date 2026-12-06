import Link from "next/link";
import { LogoMark } from "@/components/site/Logo";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-center justify-center pt-24 text-center">
      <LogoMark className="size-16" />
      <p className="eyebrow mt-8">Erreur 404</p>
      <h1 className="mt-4 max-w-xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.05] tracking-[-0.04em]">
        Cette page est en réparation… ou n&apos;existe pas.
      </h1>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-ink">Retour à l&apos;accueil</Link>
        <Link href="/boutique" className="btn btn-line">Voir la boutique</Link>
      </div>
    </section>
  );
}
