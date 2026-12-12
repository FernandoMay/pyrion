export function XpBar({
  xp,
  percent,
  target,
}: {
  xp: number;
  percent: number;
  target: number;
}) {
  return (
    <div className="w-full">
      <div className="mb-2 flex items-baseline justify-between text-xs">
        <span className="text-muted">
          <span className="font-semibold text-ember">{xp}</span> XP acumulados
        </span>
        <span className="text-muted">
          {xp % target} / {target} hacia el siguiente hito
        </span>
      </div>
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-surface-2"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={target}
        aria-valuenow={xp % target}
        aria-label="Progreso de experiencia"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-ember via-arcane to-plasma transition-[width] duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
