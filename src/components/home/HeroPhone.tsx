"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/ui/Icon";

const RealPhoneCanvas = dynamic(() => import("@/components/three/RealPhoneCanvas"), { ssr: false });

type Connection = { saveData?: boolean; effectiveType?: string };

/** Vrai iPhone 17 Pro en 3D, avec une image fixe affichée pendant le chargement du modèle. */
export function HeroPhone() {
  const [ready, setReady] = useState(false);
  const [load3d, setLoad3d] = useState(false);
  const [onDemand, setOnDemand] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  // La 3D passe après tout le reste. Mobile, connexion lente ou économie de données : seulement à la demande.
  useEffect(() => {
    const net = (navigator as Navigator & { connection?: Connection }).connection;
    const mobile = window.matchMedia("(pointer: coarse), (max-width: 767.98px)").matches;
    if (mobile || net?.saveData || /2g|3g/.test(net?.effectiveType ?? "")) {
      setOnDemand(true);
      return;
    }
    let idle = 0;
    let timer = 0;
    const start = () => {
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(() => setLoad3d(true), { timeout: 2500 });
      else timer = globalThis.setTimeout(() => setLoad3d(true), 800) as unknown as number;
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="absolute inset-0">
      <AnimatePresence>
        {!ready && (
          <motion.div
            key="poster"
            exit={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
            transition={{ duration: 0.6 }}
            className="absolute inset-[16%] flex items-center justify-center"
          >
            <Image
              src="/produits/iphone-17-pro.webp"
              alt="iPhone 17 Pro orange cosmique"
              width={527}
              height={652}
              priority
              sizes="(max-width: 1024px) 60vw, 26rem"
              className="h-full w-auto object-contain opacity-90 drop-shadow-[0_30px_40px_rgba(0,0,0,0.2)]"
            />
          </motion.div>
        )}
      </AnimatePresence>
      {load3d && <RealPhoneCanvas onReady={onReady} />}
      {onDemand && !ready && (
        <button
          type="button"
          disabled={load3d}
          onClick={() => setLoad3d(true)}
          className="absolute bottom-[6%] left-1/2 z-10 flex h-11 -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-card px-4 text-sm text-ink"
        >
          <Icon name="phone" size={14} className="text-brand" />
          {load3d ? "Chargement…" : "Voir en 3D"}
        </button>
      )}
      <AnimatePresence>
        {ready && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.6 }}
            className="pointer-events-none absolute bottom-[3%] left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-line/80 bg-card/80 px-3.5 py-1.5 text-xs text-muted backdrop-blur"
          >
            <Icon name="phone" size={14} className="text-brand" />
            Glissez pour le faire tourner · touchez pour le retourner
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
