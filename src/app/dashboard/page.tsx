"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Nav } from "@/components/nav";
import { Creature } from "@/components/creature";
import { LevelBadge } from "@/components/level-badge";
import { XpBar } from "@/components/xp-bar";
import { usePyrion } from "@/lib/store";
import { DIMENSION_LABELS, LEVEL_DESCRIPTIONS } from "@/lib/scan";
import { getMission } from "@/lib/content";
import { xpToNextLevel } from "@/lib/xp";

export default function DashboardPage() {
  const router = useRouter();
  const { state, isHydrated, level } = usePyrion();
  const { profile, assessment, cards, missions, submissions } = state;

  useEffect(() => {
    if (!isHydrated) return;
    if (!profile) {
      router.replace("/onboarding");
      return;
    }
    if (!assessment) {
      router.replace("/scan");
    }
  }, [isHydrated, profile, assessment, router]);

  if (!isHydrated || !profile || !assessment || !level) {
    return (
      <>
        <Nav />
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-16">
          <p className="text-sm text-muted">Cargando tu panel…</p>
        </main>
      </>
    );
  }

  const nextMission = getMission(assessment.recommendedMissionId);
  const xpProgress = xpToNextLevel(state.xp);
  const unlockedCards = Object.values(cards).filter(
    (cardState) => cardState !== "locked",
  ).length;
  const masteredCards = Object.values(cards).filter(
    (cardState) => cardState === "mastered",
  ).length;
  const completedMissions = Object.values(missions).filter(
    (missionState) => missionState === "completed",
  ).length;

  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
              {profile.industry} · {profile.role}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-white">
              Hola, {profile.name.split(" ")[0]}
            </h1>
            <p className="mt-1 text-sm text-muted">
              Objetivo: {profile.goal}
            </p>
          </div>
          <LevelBadge level={level} size="md" />
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
          <section className="rounded-2xl border border-line bg-surface p-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
              Tu criatura
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-6">
              <Creature stage={state.creatureStage} size={200} />
              <div className="min-w-[220px] flex-1">
                <h2 className="font-display text-xl font-semibold text-white">
                  {state.creatureStage === "evolved"
                    ? "Etapa evolucionada"
                    : "Etapa inicial"}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {state.creatureStage === "evolved"
                    ? "Se transformó al aprobar tu primera misión con evidencia verificable."
                    : "Evoluciona cuando apruebas una misión con evidencia verificable, no por acumular puntos."}
                </p>
                <div className="mt-5">
                  <XpBar
                    xp={state.xp}
                    percent={xpProgress.percent}
                    target={xpProgress.target}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
              Nivel {level} · {LEVEL_DESCRIPTIONS[level]}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Stat label="Cartas" value={`${unlockedCards}/12`} />
              <Stat label="Dominadas" value={`${masteredCards}`} />
              <Stat label="Misiones" value={`${completedMissions}`} />
              <Stat label="Entregas" value={`${submissions.length}`} />
            </div>

            <div className="mt-6">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-plasma">
                Fortalezas
              </p>
              <p className="mt-1 text-sm text-white">
                {assessment.strengths
                  .map((dimension) => DIMENSION_LABELS[dimension])
                  .join(" · ")}
              </p>
              <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-ember">
                Brechas a trabajar
              </p>
              <p className="mt-1 text-sm text-white">
                {assessment.gaps
                  .map((dimension) => DIMENSION_LABELS[dimension])
                  .join(" · ")}
              </p>
            </div>
          </section>
        </div>

        <section className="mt-5 rounded-2xl border border-ember/30 bg-gradient-to-br from-surface to-obsidian p-6">
          <p className="text-[11px] uppercase tracking-[0.22em] text-ember">
            Siguiente paso
          </p>
          {nextMission && (
            <>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                {nextMission.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                {nextMission.objective}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href={`/mission/${nextMission.id}`}
                  className="rounded-xl bg-ember px-5 py-2.5 text-sm font-semibold text-obsidian transition-transform hover:scale-[1.02]"
                >
                  {missions[nextMission.id] === "completed"
                    ? "Repetir misión"
                    : "Abrir misión"}
                </Link>
                <Link
                  href="/deck"
                  className="rounded-xl border border-line px-5 py-2.5 text-sm text-muted transition-colors hover:text-white"
                >
                  Ver mi colección
                </Link>
                <span className="text-xs text-muted">+{nextMission.xp} XP</span>
              </div>
            </>
          )}
        </section>
      </main>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-obsidian/60 p-3">
      <p className="font-display text-xl font-semibold text-white">{value}</p>
      <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-muted">
        {label}
      </p>
    </div>
  );
}
