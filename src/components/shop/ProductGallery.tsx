"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/lib/products";
import { ProductVisual } from "./DeviceArt";
import { cn } from "@/lib/format";

export function ProductGallery({ product }: { product: Product }) {
  const views = [product.image ?? null, ...(product.gallery ?? [])];
  const [i, setI] = useState(0);
  const current = views[i];
  const isScene = i > 0;
  const cover = isScene || product.imageFit === "cover";

  return (
    <div className="lg:sticky lg:top-28 lg:self-start">
      <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-line/80 bg-card">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,var(--color-card),var(--color-paper-2)_75%)]" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={cover ? "absolute inset-0" : "absolute inset-[9%]"}
          >
            {isScene && current ? (
              <Image src={current} alt={`${product.name}, mise en scène`} fill sizes="(max-width: 1024px) 92vw, 50vw" className="object-cover" />
            ) : (
              <ProductVisual product={product} priority sizes="(max-width: 1024px) 92vw, 50vw" />
            )}
          </motion.div>
        </AnimatePresence>
        <span className="absolute left-5 top-5 rounded-full bg-card px-3 py-1.5 text-sm text-ink-2">{product.condition}</span>
        <span className="absolute bottom-5 left-5 rounded-full bg-card/80 px-2.5 py-1 text-xs text-muted backdrop-blur">
          {product.image ? "Photo du modèle" : "Illustration · photo réelle en boutique"}
          {product.condition !== "Neuf" && product.image ? " · modèle présenté neuf" : ""}
        </span>
      </div>

      {views.length > 1 && (
        <div className="mt-3 flex gap-2" role="tablist" aria-label="Visuels du produit">
          {views.map((v, k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={i === k}
              aria-label={k === 0 ? "Vue produit" : `Mise en scène ${k}`}
              onClick={() => setI(k)}
              className={cn(
                "relative size-20 overflow-hidden rounded-2xl border bg-card transition",
                i === k ? "border-ink" : "border-line hover:border-faint",
              )}
            >
              {k === 0 ? (
                <span className="absolute inset-1.5">
                  <ProductVisual product={product} sizes="80px" />
                </span>
              ) : (
                v && <Image src={v} alt="" fill sizes="80px" className="object-cover" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
