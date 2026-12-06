import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { JsonLd, breadcrumbLd } from "@/lib/jsonld";

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
  titleNode,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  crumbs: { name: string; path: string }[];
  children?: React.ReactNode;
  titleNode?: React.ReactNode;
}) {
  const all = [{ name: "Accueil", path: "/" }, ...crumbs];
  return (
    <section className="relative isolate overflow-hidden pb-14 pt-32 sm:pt-40">
      <JsonLd data={breadcrumbLd(all)} />
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(38,38,39,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(38,38,39,0.045)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_60%_80%_at_80%_0%,#000_20%,transparent_70%)]" />
      </div>
      <div className="container-x">
        <nav aria-label="Fil d'Ariane" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
            {all.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <Icon name="right" size={13} className="text-faint" />}
                {i < all.length - 1 ? (
                  <Link href={c.path} className="hover:text-ink">
                    {c.name}
                  </Link>
                ) : (
                  <span className="text-ink" aria-current="page">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            {titleNode ?? (
              <h1 className="mt-5 text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[1.02] tracking-[-0.04em]">{title}</h1>
            )}
          </div>
          {intro && <p className="max-w-md text-lg leading-relaxed text-muted lg:justify-self-end">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
