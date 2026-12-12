import type { Submission } from "@/lib/types";

export function RubricResult({ submission }: { submission: Submission }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
            Resultado de la rúbrica
          </p>
          <p className="mt-1 font-display text-2xl font-semibold text-white">
            {submission.percent}%
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            submission.passed
              ? "bg-plasma/15 text-plasma"
              : "bg-ember/15 text-ember"
          }`}
        >
          {submission.passed ? "Misión aprobada" : "Requiere otra iteración"}
        </span>
      </div>

      <ul className="mt-5 space-y-3">
        {submission.criteria.map((criterion) => {
          const ratio =
            criterion.weight === 0
              ? 0
              : Math.round((criterion.awarded / criterion.weight) * 100);
          return (
            <li key={criterion.id} className="rounded-xl bg-obsidian/60 p-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-white">
                  {criterion.label}
                </span>
                <span className="text-xs text-muted">
                  {criterion.awarded}/{criterion.weight}
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-ember to-plasma"
                  style={{ width: `${ratio}%` }}
                />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {criterion.feedback}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
