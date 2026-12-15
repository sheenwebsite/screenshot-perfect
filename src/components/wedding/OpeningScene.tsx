import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import landscapeAsset from "@/assets/haveli-landscape.webp.asset.json";
import portraitAsset from "@/assets/haveli-portrait.webp.asset.json";
import { OrnamentalDivider, PetalField } from "./Ornaments";

type OpeningSceneProps = {
  onEnter: () => void;
};

type DoorLayerProps = {
  side: "left" | "right";
  open: boolean;
  reduceMotion: boolean;
};

function HaveliSource() {
  return <source media="(max-width: 767px)" srcSet={portraitAsset.url} />;
}

function DoorLayer({ side, open, reduceMotion }: DoorLayerProps) {
  return (
    <picture className="absolute inset-0">
      <HaveliSource />
      <motion.img
        src={landscapeAsset.url}
        alt=""
        className={`door-layer door-${side}`}
        initial={false}
        animate={{
          rotateY: open ? (side === "left" ? -108 : 108) : 0,
          opacity: open ? 0 : 1,
        }}
        transition={{
          duration: reduceMotion ? 0 : 2.15,
          delay: open && !reduceMotion ? 0.15 : 0,
          ease: [0.65, 0, 0.35, 1],
        }}
        aria-hidden="true"
      />
    </picture>
  );
}

export function OpeningScene({ onEnter }: OpeningSceneProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const doorTimer = window.setTimeout(() => setPhase(1), reduceMotion ? 0 : 2100);
    const cardTimer = window.setTimeout(() => setPhase(2), reduceMotion ? 0 : 3900);

    return () => {
      window.clearTimeout(doorTimer);
      window.clearTimeout(cardTimer);
    };
  }, [reduceMotion]);

  const doorsOpen = phase >= 1;

  return (
    <motion.section
      className="opening-scene"
      aria-label="Rohan and Vaishnavi's wedding invitation opening"
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.8 }}
    >
      <div className="opening-artboard-frame">
        <motion.div
          className="opening-artboard"
          initial={reduceMotion ? false : { opacity: 0, scale: 1.055 }}
          animate={{ opacity: 1, scale: phase === 0 ? 1 : phase === 1 ? 1.075 : 1.14 }}
          transition={{
            opacity: { duration: reduceMotion ? 0 : 1.6 },
            scale: { duration: reduceMotion ? 0 : 3.1, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          <picture>
            <HaveliSource />
            <img
              src={landscapeAsset.url}
              alt="A sage-green and ivory Rajasthani haveli adorned with marigold garlands for Rohan and Vaishnavi's wedding"
              className="h-full w-full"
              fetchPriority="high"
            />
          </picture>
          <div className="door-interior" aria-hidden="true" />
          <DoorLayer side="left" open={doorsOpen} reduceMotion={reduceMotion} />
          <DoorLayer side="right" open={doorsOpen} reduceMotion={reduceMotion} />
        </motion.div>
      </div>

      <div className="opening-vignette" aria-hidden="true" />
      <div className="sway-garland sway-garland-left" aria-hidden="true" />
      <div className="sway-garland sway-garland-right" aria-hidden="true" />
      <PetalField />

      <button type="button" onClick={onEnter} className="opening-skip">
        Skip introduction
      </button>

      <AnimatePresence>
        {phase < 2 ? (
          <motion.div
            className="opening-prelude"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.8 }}
          >
            <span className="font-script text-4xl text-accent">R & V</span>
            <span className="mt-2 font-sans text-[0.6rem] tracking-[0.28em] text-primary-foreground uppercase">
              A celebration of love & togetherness
            </span>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {phase >= 1 ? (
          <motion.div
            className="opening-invitation-shade"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 2 ? 0.52 : 0.12 }}
            transition={{ duration: reduceMotion ? 0 : 1.2 }}
            aria-hidden="true"
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {phase === 2 ? (
          <motion.div
            className="opening-card-shell"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="opening-card"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.3, y: 160 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 1.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-display text-lg italic text-sage sm:text-xl">
                With the blessings of our families
              </p>
              <div className="my-5">
                <OrnamentalDivider />
              </div>
              <h1 className="font-script text-[3.4rem] leading-[0.95] text-primary sm:text-7xl">
                ROHAN <span className="text-gold">&</span> VAISHNAVI
              </h1>
              <p className="mx-auto mt-6 max-w-sm font-display text-lg leading-7 text-muted-foreground sm:text-xl">
                Together with our families, we invite you to celebrate our special day.
              </p>
              <p className="mt-5 font-sans text-[0.65rem] font-medium tracking-[0.25em] text-sage uppercase">
                18 · 12 · 2026 — Belagavi
              </p>
              <button
                type="button"
                onClick={onEnter}
                className="button-primary mt-7 w-full sm:w-auto"
              >
                Enter the wedding
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.section>
  );
}
