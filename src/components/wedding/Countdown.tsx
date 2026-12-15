import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

import { getWeddingCountdown, type CountdownValues } from "@/lib/wedding";

const labels = ["Days", "Hours", "Minutes", "Seconds"] as const;

function TimeUnit({ value, label }: { value: number | null; label: string }) {
  const reduceMotion = useReducedMotion();
  const displayValue = value === null ? "--" : String(value).padStart(2, "0");

  return (
    <div className="relative flex min-w-0 flex-1 flex-col items-center">
      <div className="flex h-16 items-center overflow-hidden sm:h-24">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={displayValue}
            initial={reduceMotion ? false : { y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: reduceMotion ? 0 : -24, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="font-display text-5xl font-light tabular-nums sm:text-7xl"
          >
            {displayValue}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-3 font-sans text-[0.62rem] font-medium tracking-[0.24em] uppercase opacity-75 sm:text-xs">
        {label}
      </span>
    </div>
  );
}

export function Countdown() {
  const [countdown, setCountdown] = useState<CountdownValues | null>(null);

  useEffect(() => {
    const update = () => setCountdown(getWeddingCountdown(Date.now()));
    const initialTimer = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 1000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, []);

  const values = countdown
    ? [countdown.days, countdown.hours, countdown.minutes, countdown.seconds]
    : [null, null, null, null];

  return (
    <div className="mx-auto w-full max-w-4xl text-primary-foreground">
      <div className="flex items-start" aria-label="Countdown to the wedding reception">
        {values.map((value, index) => (
          <TimeUnit key={labels[index] ?? index} value={value} label={labels[index] ?? ""} />
        ))}
      </div>
      <p className="mt-8 text-center font-display text-xl italic text-accent" aria-live="polite">
        {countdown?.phase === "today"
          ? "Today is the day — we look forward to celebrating with you!"
          : countdown?.phase === "complete"
            ? "Thank you for being part of our celebration."
            : "Until we celebrate together"}
      </p>
    </div>
  );
}
