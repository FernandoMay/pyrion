"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Nav } from "@/components/nav";
import { SkillCard } from "@/components/skill-card";
import { usePyrion } from "@/lib/store";
import { CATEGORY_LABELS, RARITY_LABELS, SKILLS } from "@/lib/content";
import type { CardState, Skill } from "@/lib/types";

export default function DeckPage() {
  const router = useRouter();
  const { state, isHydrated } = usePyrion();
  const [selected, setSelected] = useState<Skill | null>(null);

  useEffect(() => {
    if (isHydrated && !state.profile) {
      router.replace("/onboarding");
    }
  }, [isHydrated, state.profile, router]);

  const cardState = (skill: Skill): CardState =>
    state.cards[skill.id] ?? "locked";

  const owned = SKILLS.filter((skill) => cardState(skill) !== "locked").length;

  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-ember">
              Skill Deck
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-white">
              Tu colección de competencias
            </h1>
            <p className="mt-1 text-sm text-muted">
              {owned} de {SKILLS.length} cartas desbloqueadas. La rareza es
              coleccionable; el dominio se gana con evidencia.
            </p>
          </div>
          <Link
            href="/dashboard"
            className="rounded-xl border border-line px-4 py-2 text-sm text-muted transition-colors hover:text-white"
          >
            Volver al panel
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {SKILLS.map((skill) => (
            <SkillCard
              key={skill.id}
              skill={skill}
              state={cardState(skill)}
              onClick={() => setSelected(skill)}
            />
          ))}
        </div>
      </main>

      {selected && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-obsidian/90 p-5 backdrop-blur"
          role="dialog"
          aria-modal="true"
          aria-label={`Detalle de ${selected.name}`}
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-line bg-surface p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-ember">
                  {CATEGORY_LABELS[selected.category]} ·{" "}
                  {RARITY_LABELS[selected.rarity]}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                  {selected.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-line px-2.5 py-1 text-xs text-muted transition-colors hover:text-white"
                aria-label="Cerrar detalle"
              >
                Cerrar
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              {selected.description}
            </p>

            <dl className="mt-5 space-y-3 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">
                  Nivel recomendado
                </dt>
                <dd className="text-white">{selected.levelRequired}+</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">
                  Evidencia de dominio
                </dt>
                <dd className="text-white">{selected.evidenceHint}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">
                  Estado
                </dt>
                <dd className="text-white">
                  {cardState(selected) === "mastered"
                    ? "Dominada con evidencia"
                    : cardState(selected) === "available"
                      ? "Desbloqueada, sin evidencia todavía"
                      : "Bloqueada"}
                </dd>
              </div>
            </dl>

            {selected.missionId && (
              <Link
                href={`/mission/${selected.missionId}`}
                className="mt-6 block rounded-xl bg-ember px-5 py-2.5 text-center text-sm font-semibold text-obsidian"
              >
                Ir a la misión asociada
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
}
