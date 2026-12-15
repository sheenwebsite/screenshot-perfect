import { Flower2 } from "lucide-react";

const petals = [
  { left: 7, delay: -2, duration: 13, size: 12 },
  { left: 16, delay: -9, duration: 17, size: 9 },
  { left: 27, delay: -5, duration: 15, size: 14 },
  { left: 38, delay: -12, duration: 19, size: 10 },
  { left: 49, delay: -3, duration: 16, size: 8 },
  { left: 59, delay: -14, duration: 20, size: 13 },
  { left: 68, delay: -7, duration: 14, size: 9 },
  { left: 77, delay: -11, duration: 18, size: 12 },
  { left: 86, delay: -4, duration: 15, size: 10 },
  { left: 94, delay: -16, duration: 21, size: 14 },
];

export function PetalField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {petals.map((petal, index) => (
        <span
          key={index}
          className="falling-petal"
          style={{
            left: `${petal.left}%`,
            width: `${petal.size}px`,
            height: `${petal.size * 0.7}px`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

export function OrnamentalDivider({ light = false }: { light?: boolean }) {
  return (
    <div
      className={`mx-auto flex w-full max-w-xs items-center gap-4 ${light ? "text-accent" : "text-gold"}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-current opacity-45" />
      <Flower2 className="size-5" strokeWidth={1.25} />
      <span className="size-1.5 rotate-45 bg-current" />
      <Flower2 className="size-5" strokeWidth={1.25} />
      <span className="h-px flex-1 bg-current opacity-45" />
    </div>
  );
}

export function Mandala({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1">
        <circle cx="100" cy="100" r="92" />
        <circle cx="100" cy="100" r="70" />
        <circle cx="100" cy="100" r="34" />
        {Array.from({ length: 12 }, (_, index) => (
          <ellipse
            key={index}
            cx="100"
            cy="48"
            rx="16"
            ry="38"
            transform={`rotate(${index * 30} 100 100)`}
          />
        ))}
        {Array.from({ length: 8 }, (_, index) => (
          <path
            key={index}
            d="M100 66C112 78 112 91 100 100C88 91 88 78 100 66Z"
            transform={`rotate(${index * 45 + 22.5} 100 100)`}
          />
        ))}
        <circle cx="100" cy="100" r="8" fill="currentColor" fillOpacity="0.18" />
      </g>
    </svg>
  );
}

export function MarigoldBorder() {
  return (
    <div className="marigold-border" aria-hidden="true">
      {Array.from({ length: 19 }, (_, index) => (
        <span key={index} />
      ))}
    </div>
  );
}
