"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { products, type Family } from "@/lib/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { SplitText } from "@/components/reactbits/SplitText";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/format";

const tabs: { id: Family; label: string }[] = [
  { id: "apple", label: "Apple" },
  { id: "samsung", label: "Samsung" },
  { id: "gaming", label: "Gaming" },
  { id: "accessoires", label: "Accessoires" },
];

export function ShopPreview() {
  const [tab, setTab] = useState<Family>("apple");
  const list = products
    .filter((p) => p.family === tab)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
    .slice(0, 4);

  return (
    <section className="relative bg-paper-2/60 py-16 sm:py-32" aria-labelledby="shop-title">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">Merat Store</p>
            <SplitText
              as="h2"
              id="shop-title"
              text="La boutique où l'on vous conseille vraiment."
              splitType="words"
              stagger={0.05}
              className="mt-5 max-w-2xl text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.04] tracking-[-0.035em]"
            />
            <p className="mt-5 max-w-xl text-muted">
              iPhone neufs et reconditionnés par notre atelier, Samsung Galaxy, consoles et accessoires d&apos;origine.
              Commandez en ligne, payez au retrait ou à la livraison.
            </p>
          </div>

          <div role="tablist" aria-label="Catégories" className="flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-card p-1 [scrollbar-width:none]">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-sm transition-colors sm:px-5",
                  tab === t.id ? "text-paper" : "text-muted hover:text-ink",
                )}
              >
                {tab === t.id && (
                  <motion.span
                    layoutId="shop-tab"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="rail mt-8 grid gap-3 [--rail-w:62%] sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center sm:mt-10">
          <Link href={`/boutique?famille=${tab}`} className="btn btn-ink">
            Voir toute la boutique <Icon name="right" size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
