import type { CreatureStage } from "@/lib/types";

/**
 * Original creature design. Two visual stages tied to a real milestone:
 * "spark" before the first passed mission, "evolved" after it.
 */
export function Creature({
  stage,
  size = 220,
}: {
  stage: CreatureStage;
  size?: number;
}) {
  const evolved = stage === "evolved";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      role="img"
      aria-label={
        evolved
          ? "Criatura en etapa evolucionada"
          : "Criatura en etapa inicial"
      }
    >
      <defs>
        <radialGradient id="aura" cx="50%" cy="50%" r="50%">
          <stop
            offset="0%"
            stopColor={evolved ? "#8A6BE8" : "#F2C66D"}
            stopOpacity={evolved ? "0.35" : "0.18"}
          />
          <stop offset="100%" stopColor="#101019" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="body" x1="60" y1="180" x2="170" y2="50">
          <stop offset="0%" stopColor={evolved ? "#52D5CF" : "#F2C66D"} />
          <stop offset="100%" stopColor={evolved ? "#8A6BE8" : "#F2A65A"} />
        </linearGradient>
      </defs>

      <circle cx="110" cy="110" r="104" fill="url(#aura)" />

      {evolved && (
        <g opacity="0.85">
          <path
            d="M110 58c-18-16-40-20-58-16 10 12 14 24 13 36-14 3-24 10-31 20 18 6 30 16 38 28-9 14-10 26-7 38 14-12 30-18 45-19 15 1 31 7 45 19 3-12 2-24-7-38 8-12 20-22 38-28-7-10-17-17-31-20-1-12 3-24 13-36-18-4-40 0-58 16Z"
            fill="url(#body)"
            opacity="0.28"
          />
        </g>
      )}

      <ellipse cx="110" cy="128" rx={evolved ? 46 : 34} ry={evolved ? 52 : 40} fill="url(#body)" />

      <path
        d="M110 44c8 13 4 21 0 27-3 5-2 8 2 10 5-2 7-6 8-11 6 7 9 14 9 21 0 10-8 17-19 17s-19-7-19-17c0-7 4-13 8-17 1 5 3 8 6 9-3-12-1-24 5-39Z"
        fill="#fff"
        fillOpacity="0.9"
      />

      <circle cx="97" cy="120" r="5" fill="#101019" />
      <circle cx="123" cy="120" r="5" fill="#101019" />
      <circle cx="98.5" cy="118.5" r="1.6" fill="#fff" />
      <circle cx="124.5" cy="118.5" r="1.6" fill="#fff" />

      <path
        d="M103 138c3 3 11 3 14 0"
        stroke="#101019"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {evolved && (
        <>
          <circle cx="110" cy="196" r="3" fill="#52D5CF" />
          <circle cx="78" cy="188" r="2.2" fill="#8A6BE8" />
          <circle cx="142" cy="188" r="2.2" fill="#F2C66D" />
        </>
      )}
    </svg>
  );
}
