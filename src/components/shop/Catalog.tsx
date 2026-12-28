"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { families, minPrice, products, type Family } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/format";

type Sort = "pertinence" | "prix-asc" | "prix-desc";
const conditions = ["Tous", "Neuf", "Reconditionné", "Occasion"] as const;

export function Catalog() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = (params.get("famille") as Family | null) ?? "tout";
  const [family, setFamily] = useState<Family | "tout">(families.some((f) => f.id === initial) ? initial : "tout");
  const [condition, setCondition] = useState<(typeof conditions)[number]>("Tous");
  const [category, setCategory] = useState(params.get("categorie") ?? "Toutes");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("pertinence");

  const categories = useMemo(
    () => (family === "tout" ? [] : [...new Set(products.filter((p) => p.family === family).map((p) => p.category))]),
    [family],
  );

  const pickFamily = (f: Family | "tout") => {
    setFamily(f);
    setCategory("Toutes");
    const url = f === "tout" ? "/boutique" : `/boutique?famille=${f}`;
    router.replace(url, { scroll: false });
  };

  const list = useMemo(() => {
    const q = query
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "");
    let out = products.filter(
      (p) =>
        (family === "tout" || p.family === family) &&
        (category === "Toutes" || p.category === category) &&
        (condition === "Tous" || p.condition === condition) &&
        (!q ||
          `${p.name} ${p.brand} ${p.category}`
            .toLowerCase()
            .normalize("NFD")
            .replace(/\p{Diacritic}/gu, "")
            .includes(q)),
    );
    if (sort === "prix-asc") out = [...out].sort((a, b) => minPrice(a) - minPrice(b));
    if (sort === "prix-desc") out = [...out].sort((a, b) => minPrice(b) - minPrice(a));
    return out;
  }, [family, category, condition, query, sort]);

  return (
    <div className="container-x">
      <div className="sticky top-[5.5rem] z-30 -mx-2 rounded-[1.6rem] border border-line/80 bg-paper/85 p-2 backdrop-blur-xl">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
          <div role="tablist" aria-label="Familles de produits" className="flex gap-1 overflow-x-auto [scrollbar-width:none]">
            {families.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={family === f.id}
                onClick={() => pickFamily(f.id)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2.5 text-sm transition-colors",
                  family === f.id ? "text-paper" : "text-muted hover:text-ink",
                )}
              >
                {family === f.id && (
                  <motion.span layoutId="catalog-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-1 gap-2 lg:justify-end">
            <label className="relative flex-1 lg:max-w-xs">
              <span className="sr-only">Rechercher un produit</span>
              <Icon name="search" size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-faint" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="iPhone 15, PS5, AirPods…"
                className="field h-11 rounded-full pl-11"
              />
            </label>
            <label className="relative">
              <span className="sr-only">Trier</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="field h-11 appearance-none rounded-full pl-4 pr-10 text-sm"
              >
                <option value="pertinence">Pertinence</option>
                <option value="prix-asc">Prix croissant</option>
                <option value="prix-desc">Prix décroissant</option>
              </select>
              <Icon name="down" size={15} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" />
            </label>
          </div>
        </div>
      </div>

      {categories.length > 1 && (
        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Catégories">
          {["Toutes", ...categories].map((c) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className="chip h-10">
              {c}
              <span className="text-xs opacity-60">
                {c === "Toutes"
                  ? products.filter((p) => p.family === family).length
                  : products.filter((p) => p.family === family && p.category === c).length}
              </span>
            </button>
          ))}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {conditions.map((c) => (
          <button key={c} type="button" aria-pressed={condition === c} onClick={() => setCondition(c)} className="chip h-9 text-sm">
            {c}
          </button>
        ))}
        <p className="ml-auto text-sm text-muted" aria-live="polite">
          {list.length} article{list.length > 1 ? "s" : ""}
        </p>
      </div>

      <motion.div layout className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && (
        <div className="mt-10 rounded-[1.6rem] border border-dashed border-line p-12 text-center">
          <p className="text-lg">Aucun article ne correspond.</p>
          <p className="mt-2 text-muted">Le produit que vous cherchez n&apos;est pas en ligne ? Demandez‑nous : nous pouvons le commander.</p>
        </div>
      )}
    </div>
  );
}
