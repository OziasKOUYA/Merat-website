"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Product } from "@/lib/products";
import { minPrice } from "@/lib/products";
import { cn, fcfa } from "@/lib/format";
import { ProductVisual } from "./DeviceArt";
import { useCart } from "./CartProvider";
import { Icon } from "@/components/ui/Icon";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";

export function ProductCard({ product, className, dark = false }: { product: Product; className?: string; dark?: boolean }) {
  const { add } = useCart();
  const from = product.variants && product.variants.length > 1;
  const cover = !!product.image && product.imageFit === "cover";

  return (
    <SpotlightCard
      as="article"
      className={cn(
        "flex h-full flex-col rounded-[1.3rem] border p-2 transition-colors sm:rounded-[1.6rem] sm:p-3 duration-500",
        dark ? "border-line-dark bg-night-2 text-on-night hover:border-[#55555a]" : "border-line/80 bg-card hover:border-line",
        className,
      )}
      color={dark ? "rgba(238,80,20,0.12)" : "rgba(238,80,20,0.08)"}
    >
      <Link href={`/boutique/${product.slug}`} className="group relative z-10 flex flex-1 flex-col">
        <div
          className={cn(
            "relative aspect-square overflow-hidden rounded-[1rem] sm:aspect-[5/4] sm:rounded-[1.2rem]",
            dark ? "bg-[#2b2b2d]" : "bg-paper-2/70",
          )}
        >
          <motion.div
            className={cn("absolute inset-0", !cover && "p-3 sm:p-5")}
            whileHover={cover ? { scale: 1.05 } : { scale: 1.06, rotate: -2 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
          >
            <ProductVisual product={product} />
          </motion.div>
          <div className="absolute left-2 top-2 flex flex-wrap gap-1 sm:left-3 sm:top-3 sm:gap-1.5">
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[0.65rem] sm:px-2.5 sm:py-1 sm:text-[0.72rem]",
                dark ? "bg-night-3/80 text-[#d8d4cc]" : "bg-card/90 text-ink-2",
              )}
            >
              {product.condition}
            </span>
            {product.badge && <span className="rounded-full bg-brand px-2 py-0.5 text-[0.65rem] text-white sm:px-2.5 sm:py-1 sm:text-[0.72rem]">{product.badge}</span>}
          </div>
        </div>
        <div className="flex flex-1 flex-col px-1.5 pb-1 pt-3 sm:px-2 sm:pt-4">
          <p className={cn("truncate text-[0.62rem] uppercase tracking-[0.12em] sm:text-xs sm:tracking-[0.14em]", dark ? "text-[#8f8b84]" : "text-faint")}>
            {product.brand} · {product.category}
          </p>
          <h3 className="mt-1 text-[0.95rem] leading-snug sm:mt-1.5 sm:text-lg">{product.name}</h3>
          <div className="mt-auto flex items-end justify-between gap-3 pt-2.5 sm:pt-4">
            <p className="leading-tight">
              {from && <span className={cn("block text-xs", dark ? "text-[#8f8b84]" : "text-muted")}>à partir de</span>}
              <span className="text-[0.92rem] sm:text-[1.05rem]" style={{ fontWeight: 500 }}>
                {fcfa(minPrice(product))}
              </span>
              {product.oldPrice && (
                <span className={cn("block text-xs line-through sm:ml-2 sm:inline sm:text-sm", dark ? "text-[#77736d]" : "text-faint")}>
                  {fcfa(product.oldPrice)}
                </span>
              )}
            </p>
          </div>
        </div>
      </Link>
      <div className="relative z-10 mt-2.5 flex gap-2 px-0.5 pb-0.5 sm:mt-3 sm:px-2 sm:pb-2">
        <button
          type="button"
          onClick={() => add({ slug: product.slug, variant: product.variants?.[0]?.label, qty: 1 })}
          className={cn("btn h-10 flex-1 px-3 text-[0.8rem] sm:h-11 sm:text-sm", dark ? "bg-on-night text-night hover:bg-white" : "btn-ink")}
          aria-label={`Ajouter ${product.name} au panier`}
        >
          <Icon name="add" size={17} /> Ajouter
        </button>
        <Link
          href={`/boutique/${product.slug}`}
          aria-label={`Voir ${product.name}`}
          className={cn(
            "hidden size-11 shrink-0 items-center justify-center rounded-full border transition sm:inline-flex",
            dark ? "border-line-dark hover:border-paper" : "border-line hover:border-ink",
          )}
        >
          <Icon name="upRight" size={18} />
        </Link>
      </div>
    </SpotlightCard>
  );
}
