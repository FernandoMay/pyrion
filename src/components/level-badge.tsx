import type { Level } from "@/lib/types";
import { LEVEL_NAMES } from "@/lib/scan";

export function LevelBadge({
  level,
  size = "md",
}: {
  level: Level;
  size?: "sm" | "md" | "lg";
}) {
  const dimensions =
    size === "lg" ? "h-24 w-24 text-3xl" : size === "sm" ? "h-12 w-12 text-base" : "h-16 w-16 text-xl";

  return (
    <div className={`flex items-center gap-3`}>
      <div
        className={`${dimensions} relative flex items-center justify-center rounded-2xl border border-line bg-surface font-display font-semibold text-ember glow-ember`}
      >
        <span aria-hidden="true">{level}</span>
        <span className="sr-only">Nivel {level}</span>
      </div>
      {size !== "sm" && (
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
            Nivel {level}
          </p>
          <p className="font-display text-lg font-semibold text-white">
            {LEVEL_NAMES[level]}
          </p>
        </div>
      )}
    </div>
  );
}
