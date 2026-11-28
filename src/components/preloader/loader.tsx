"use client";
import { motion } from "framer-motion";
import { usePreloader } from ".";

// Écran de chargement sobre : fond plein + compteur mono, puis fondu.
// (L'ancienne courbe SVG restait parfois figée en haut de l'écran sur mobile.)
export default function Loader() {
  const { loadingPercent } = usePreloader();
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeOut" } }}
      className="fixed inset-0 z-[99] flex items-end justify-end bg-background p-8 md:p-14"
    >
      <span className="font-mono text-sm text-muted-foreground tabular-nums">
        {String(Math.floor(loadingPercent)).padStart(3, "0")}%
      </span>
      <span
        className="absolute bottom-0 left-0 h-[3px] bg-accent transition-[width] duration-150"
        style={{ width: `${loadingPercent}%` }}
      />
    </motion.div>
  );
}
