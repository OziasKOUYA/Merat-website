"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { fcfa, cn } from "@/lib/format";
import { useCart } from "./CartProvider";
import { Icon } from "@/components/ui/Icon";
import { whatsappLink } from "@/lib/site";
import { Magnet } from "@/components/reactbits/Magnet";

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [variant, setVariant] = useState(product.variants?.[0]?.label);
  const [qty, setQty] = useState(1);
  const price = product.variants?.find((v) => v.label === variant)?.price ?? product.price;

  return (
    <div>
      {product.variants && product.variants.length > 0 && (
        <fieldset>
          <legend className="text-sm text-muted">Choisissez la version</legend>
          <div role="radiogroup" className="mt-3 flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <button
                key={v.label}
                type="button"
                role="radio"
                aria-checked={variant === v.label}
                onClick={() => setVariant(v.label)}
                className="chip h-auto flex-col items-start gap-0.5 rounded-2xl px-4 py-2.5"
              >
                <span>{v.label}</span>
                <span className="text-xs opacity-70">{fcfa(v.price)}</span>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="mt-8 flex items-baseline gap-3">
        <motion.p key={price} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-3xl tracking-tight">
          {fcfa(price * qty)}
        </motion.p>
        {product.oldPrice && <p className="text-faint line-through">{fcfa(product.oldPrice)}</p>}
      </div>
      <p className="mt-1 text-sm text-muted">Paiement au retrait en boutique ou à la livraison · Mobile Money accepté</p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <div className="flex h-[3.25rem] items-center rounded-full border border-line bg-card">
          <button
            type="button"
            aria-label="Diminuer la quantité"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="inline-flex size-12 items-center justify-center text-muted hover:text-ink"
          >
            <Icon name="minus" size={16} />
          </button>
          <span className="w-6 text-center" aria-live="polite">
            {qty}
          </span>
          <button
            type="button"
            aria-label="Augmenter la quantité"
            onClick={() => setQty((q) => Math.min(10, q + 1))}
            className="inline-flex size-12 items-center justify-center text-muted hover:text-ink"
          >
            <Icon name="add" size={16} />
          </button>
        </div>
        <Magnet strength={8} padding={30}>
          <button type="button" onClick={() => add({ slug: product.slug, variant, qty })} className="btn btn-brand px-7">
            <Icon name="bag" size={18} /> Ajouter au panier
          </button>
        </Magnet>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <Link href="/panier" className={cn("inline-flex items-center gap-1.5 text-ink underline-offset-4 hover:underline")}>
          Voir mon panier <Icon name="right" size={15} />
        </Link>
        <a
          href={whatsappLink(`Bonjour Merat, je suis intéressé(e) par : ${product.name}${variant ? ` (${variant})` : ""}. Est‑il disponible ?`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-muted hover:text-ink"
        >
          <Icon name="whatsapp" size={16} /> Poser une question
        </a>
      </div>
    </div>
  );
}
