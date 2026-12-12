"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Nav } from "@/components/nav";
import { RubricResult } from "@/components/rubric-result";
import { usePyrion } from "@/lib/store";
import { getMission, getSkill, industryKey } from "@/lib/content";
import type { MentorMessage, Submission } from "@/lib/types";

export function MissionArena({ missionId }: { missionId: string }) {
  const router = useRouter();
  const { state, isHydrated, submitMission, startMission } = usePyrion();

  const mission = getMission(missionId);

  const [content, setContent] = useState("");
  const [submission, setSubmission] = useState<Submission | null>(null);
  const [history, setHistory] = useState<MentorMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [asking, setAsking] = useState(false);
  const [fallbackUsed, setFallbackUsed] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (isHydrated && !state.profile) {
      router.replace("/onboarding");
    }
  }, [isHydrated, state.profile, router]);

  useEffect(() => {
    if (!mission || started.current) return;
    started.current = true;
    startMission(mission.id);
  }, [mission, startMission]);

  if (!mission) {
    return (
      <>
        <Nav />
        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-16">
          <h1 className="font-display text-2xl font-semibold text-white">
            Misión no encontrada
          </h1>
          <Link href="/dashboard" className="mt-4 inline-block text-sm text-ember">
            Volver al panel
          </Link>
        </main>
      </>
    );
  }

  const example =
    mission.exampleByIndustry[industryKey(state.profile?.industry ?? "Otra")] ??
    mission.exampleByIndustry.otra;

  const rewardSkill = getSkill(mission.rewardSkillId);
  const alreadyCompleted = state.missions[mission.id] === "completed";

  async function askMentor() {
    const message = draft.trim();
    if (!message || asking || !mission) return;
    const nextHistory: MentorMessage[] = [
      ...history,
      { role: "user", content: message },
    ];
    setHistory(nextHistory);
    setDraft("");
    setAsking(true);

    try {
      const response = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          missionId: mission.id,
          message,
          history: nextHistory.slice(-6),
        }),
      });
      if (!response.ok) throw new Error("mentor unavailable");
      const data = (await response.json()) as {
        reply: string;
        fallback: boolean;
      };
      setHistory((previous) => [
        ...previous,
        { role: "assistant", content: data.reply },
      ]);
      if (data.fallback) setFallbackUsed(true);
    } catch {
      setFallbackUsed(true);
      setHistory((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            "No pude conectar con el mentor en este momento. Revisa que tu entrega tenga objetivo, contexto, instrucciones estructuradas y una forma de verificar el resultado: con eso cubres la rúbrica.",
        },
      ]);
    } finally {
      setAsking(false);
    }
  }

  function handleSubmit() {
    if (!content.trim() || !mission) return;
    const outcome = submitMission(mission.id, content, history.length > 0);
    if (outcome) setSubmission(outcome);
  }

  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-ember">
              Mission Arena · Nivel {mission.level}+ · +{mission.xp} XP
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-white">
              {mission.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              {mission.objective}
            </p>
          </div>
          <Link
            href="/dashboard"
            className="rounded-xl border border-line px-4 py-2 text-sm text-muted transition-colors hover:text-white"
          >
            Volver al panel
          </Link>
        </div>

        {alreadyCompleted && (
          <p className="mt-6 rounded-xl border border-plasma/30 bg-plasma/10 px-4 py-3 text-sm text-plasma">
            Esta misión ya está completada. Puedes repetirla; la recompensa de
            XP no se duplica.
          </p>
        )}

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-5">
            <section className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
                El reto
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white">
                {mission.brief}
              </p>

              <p className="mt-6 text-[11px] uppercase tracking-[0.22em] text-muted">
                Ejemplo para {state.profile?.industry ?? "tu industria"}
              </p>
              <p className="mt-2 rounded-xl bg-obsidian/60 p-4 text-sm leading-relaxed text-muted">
                {example}
              </p>

              <ol className="mt-6 space-y-2">
                {mission.steps.map((step, index) => (
                  <li key={step} className="flex gap-3 text-sm text-muted">
                    <span className="font-mono text-xs text-ember">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded-2xl border border-line bg-surface p-6">
              <label
                htmlFor="submission"
                className="text-[11px] uppercase tracking-[0.22em] text-muted"
              >
                Tu entrega
              </label>
              <textarea
                id="submission"
                value={content}
                onChange={(event) => setContent(event.target.value)}
                rows={10}
                placeholder="Escribe aquí tu prompt o tu solución. Incluye objetivo, contexto, instrucciones y cómo la verificarías."
                className="mt-3 w-full resize-y rounded-xl border border-line bg-obsidian/60 p-4 text-sm leading-relaxed text-white outline-none transition-colors placeholder:text-muted/50 focus:border-ember/60"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-muted">
                  {content.trim().length} caracteres · se evalúa con rúbrica
                  explícita
                </span>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!content.trim()}
                  className="rounded-xl bg-ember px-5 py-2.5 text-sm font-semibold text-obsidian transition-transform hover:scale-[1.02] disabled:opacity-40"
                >
                  Entregar misión
                </button>
              </div>
            </section>

            {submission && (
              <section className="space-y-4">
                <RubricResult submission={submission} />
                {submission.passed ? (
                  <div className="rounded-2xl border border-plasma/30 bg-plasma/10 p-5">
                    <p className="font-display text-lg font-semibold text-white">
                      Evolucionaste
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      +{mission.xp} XP por la misión y +50 XP por la evidencia.
                      {rewardSkill
                        ? ` Carta dominada: ${rewardSkill.name}.`
                        : ""}
                    </p>
                    <Link
                      href="/dashboard"
                      className="mt-4 inline-block rounded-xl bg-ember px-5 py-2.5 text-sm font-semibold text-obsidian"
                    >
                      Ver mi evolución
                    </Link>
                  </div>
                ) : (
                  <p className="rounded-2xl border border-ember/30 bg-ember/10 p-4 text-sm text-ember">
                    Necesitas 60% para aprobar. Ajusta la entrega con la
                    retroalimentación de arriba y vuelve a entregar.
                  </p>
                )}
              </section>
            )}
          </div>

          <aside className="rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.22em] text-arcane">
                MIRAI Coach
              </p>
              {fallbackUsed && (
                <span className="rounded-full bg-ember/15 px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] text-ember">
                  modo local
                </span>
              )}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              El mentor conoce tu perfil, la misión y la rúbrica. No escribe la
              entrega por ti: te ayuda a estructurarla.
            </p>

            <div className="mt-4 max-h-[380px] space-y-3 overflow-y-auto pr-1">
              {history.length === 0 && (
                <p className="rounded-xl bg-obsidian/60 p-3 text-xs leading-relaxed text-muted">
                  Pregúntame algo como: «¿cómo empiezo mi prompt de campaña?».
                </p>
              )}
              {history.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`rounded-xl p-3 text-xs leading-relaxed ${
                    message.role === "user"
                      ? "bg-arcane/15 text-white"
                      : "bg-obsidian/70 text-muted"
                  }`}
                >
                  <p className="mb-1 text-[10px] uppercase tracking-[0.12em] text-muted">
                    {message.role === "user" ? "Tú" : "MIRAI Coach"}
                  </p>
                  {message.content}
                </div>
              ))}
              {asking && (
                <p className="text-xs text-muted">El mentor está escribiendo…</p>
              )}
            </div>

            <div className="mt-4 flex gap-2">
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    void askMentor();
                  }
                }}
                placeholder="Escribe tu duda"
                aria-label="Mensaje para el mentor"
                className="flex-1 rounded-xl border border-line bg-obsidian/60 px-3 py-2.5 text-xs text-white outline-none placeholder:text-muted/60 focus:border-arcane/60"
              />
              <button
                type="button"
                onClick={() => void askMentor()}
                disabled={asking || !draft.trim()}
                className="rounded-xl border border-arcane/40 px-3 py-2.5 text-xs font-medium text-arcane transition-colors hover:bg-arcane/10 disabled:opacity-40"
              >
                Enviar
              </button>
            </div>
            <p className="mt-2 text-[10px] leading-relaxed text-muted">
              La conversación no otorga XP. Solo la evidencia entregada cuenta.
            </p>
          </aside>
        </div>
      </main>
    </>
  );
}
