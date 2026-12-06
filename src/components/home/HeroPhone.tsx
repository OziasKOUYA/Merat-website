"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/ui/Icon";

const RealPhoneCanvas = dynamic(() => import("@/components/three/RealPhoneCanvas"), { ssr: false });

/** Vrai iPhone 17 Pro en 3D, avec une image fixe affichée pendant le chargement du modèle. */
export function HeroPhone() {
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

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
      <RealPhoneCanvas onReady={onReady} />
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
