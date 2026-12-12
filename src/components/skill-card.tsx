"use client";

import { motion } from "motion/react";
import type { CardState, Skill } from "@/lib/types";
import { CATEGORY_LABELS, RARITY_LABELS } from "@/lib/content";

const STATE_LABEL: Record<CardState, string> = {
  locked: "Bloqueada",
  available: "Disponible",
  mastered: "Dominada",
};

export function SkillCard({
  skill,
  state,
  onClick,
  compact = false,
}: {
  skill: Skill;
  state: CardState;
  onClick?: () => void;
  compact?: boolean;
}) {
  const mastered = state === "mastered";
  const locked = state === "locked";

  const foil =
    skill.rarity === "epic"
      ? "card-foil"
      : skill.rarity === "special"
        ? "card-special"
        : "";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={locked ? undefined : { y: -4 }}
      whileTap={locked ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      aria-label={`${skill.name}, ${RARITY_LABELS[skill.rarity]}, ${STATE_LABEL[state]}`}
      className={`group relative flex ${compact ? "h-40" : "h-60"} w-full flex-col overflow-hidden rounded-2xl border text-left transition-colors ${
        locked
          ? "border-line bg-surface/40 opacity-55"
          : "border-line bg-surface hover:border-ember/50"
      }`}
    >
      <div className={`relative flex-1 ${foil}`}>
        <div className="absolute inset-0 grid place-items-center">
          <CategoryGlyph category={skill.category} locked={locked} />
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-obsidian/70 px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-muted">
          {CATEGORY_LABELS[skill.category]}
        </span>
        {mastered && (
          <span className="absolute right-3 top-3 rounded-full bg-plasma/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-plasma">
            Dominada
          </span>
        )}
        {locked && (
          <span className="absolute right-3 top-3 text-sm text-muted" aria-hidden="true">
            🔒
          </span>
        )}
      </div>

      <div className="border-t border-line bg-obsidian/60 p-3">
        <p className="font-display text-sm font-semibold leading-tight text-white">
          {skill.name}
        </p>
        <p className="mt-1 text-[11px] text-muted">
          {RARITY_LABELS[skill.rarity]} · Nivel {skill.levelRequired}+
        </p>
      </div>
    </motion.button>
  );
}

function CategoryGlyph({
  category,
  locked,
}: {
  category: string;
  locked: boolean;
}) {
  const stroke = locked ? "#4a4a5e" : "#F2C66D";
  const common = {
    stroke,
    strokeWidth: 1.6,
    fill: "none",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
      {category === "prompting" && (
        <>
          <path d="M14 22h30l-8-8" {...common} />
          <path d="M50 42H20l8 8" {...common} />
        </>
      )}
      {category === "research" && (
        <>
          <circle cx="28" cy="28" r="12" {...common} />
          <path d="M37 37l12 12" {...common} />
        </>
      )}
      {category === "data" && (
        <>
          <path d="M16 48V28" {...common} />
          <path d="M28 48V18" {...common} />
          <path d="M40 48V34" {...common} />
          <path d="M52 48V24" {...common} />
        </>
      )}
      {category === "automation" && (
        <>
          <path d="M42 20a14 14 0 1 0 4 20" {...common} />
          <path d="M46 14v8h-8" {...common} />
        </>
      )}
      {category === "development" && (
        <>
          <path d="M22 22L12 32l10 10" {...common} />
          <path d="M42 22l10 10-10 10" {...common} />
          <path d="M36 16l-8 32" {...common} />
        </>
      )}
      {category === "agents" && (
        <>
          <rect x="18" y="22" width="28" height="22" rx="6" {...common} />
          <circle cx="28" cy="33" r="2.5" {...common} />
          <circle cx="38" cy="33" r="2.5" {...common} />
          <path d="M32 22v-8" {...common} />
          <circle cx="32" cy="12" r="2.5" {...common} />
        </>
      )}
      {category === "strategy" && (
        <>
          <circle cx="32" cy="32" r="16" {...common} />
          <circle cx="32" cy="32" r="7" {...common} />
          <path d="M32 8v6M32 50v6M8 32h6M50 32h6" {...common} />
        </>
      )}
    </svg>
  );
}
