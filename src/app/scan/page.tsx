"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Nav } from "@/components/nav";
import { PackReveal } from "@/components/pack-reveal";
import { usePyrion } from "@/lib/store";
import { answerQuestion, SCAN_QUESTIONS } from "@/lib/scan";
import { getSkill, starterPackForLevel } from "@/lib/content";
import type { AssessmentAnswer, AssessmentResult } from "@/lib/types";

export default function ScanPage() {
  const router = useRouter();
  const { state, isHydrated, completeAssessment, openPack } = usePyrion();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<AssessmentAnswer[]>([]);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [revealing, setRevealing] = useState(false);

  useEffect(() => {
    if (isHydrated && !state.profile) {
      router.replace("/onboarding");
    }
  }, [isHydrated, state.profile, router]);

  const question = SCAN_QUESTIONS[index];
  const current = answers.find((answer) => answer.questionId === question.id);
  const isLast = index === SCAN_QUESTIONS.length - 1;
  const progress = Math.round(((index + (current ? 1 : 0)) / SCAN_QUESTIONS.length) * 100);

  const packSkills = useMemo(() => {
    if (!result) return [];
    return starterPackForLevel(result.level)
      .map((skillId) => getSkill(skillId))
      .filter((skill): skill is NonNullable<typeof skill> => Boolean(skill));
  }, [result]);

  function selectOption(optionId: string) {
    const answer = answerQuestion(question, optionId);
    setAnswers((previous) => [
      ...previous.filter((entry) => entry.questionId !== question.id),
      answer,
    ]);
  }

  function handleNext() {
    if (!current) return;
    if (!isLast) {
      setIndex((previous) => previous + 1);
      return;
    }
    const assessment = completeAssessment(answers);
    setResult(assessment);
    openPack();
    setRevealing(true);
  }

  function handleBack() {
    if (index === 0) return;
    setIndex((previous) => previous - 1);
  }

  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-14">
        <p className="text-[11px] uppercase tracking-[0.22em] text-ember">
          Paso 2 de 3 · SkillScan
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-white">
          Diagnóstico de madurez en IA
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Responde por tu situación actual, no por lo que te gustaría hacer.
          El resultado sale de una rúbrica fija: las mismas respuestas dan
          siempre el mismo nivel.
        </p>

        <div className="mt-8 h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
          <div
            className="h-full rounded-full bg-gradient-to-r from-ember to-plasma transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-muted">
          Pregunta {index + 1} de {SCAN_QUESTIONS.length}
        </p>

        <section className="mt-6 rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-display text-xl font-semibold leading-snug text-white">
            {question.prompt}
          </h2>
          <div className="mt-5 space-y-2.5">
            {question.options.map((option) => {
              const selected = current?.optionId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => selectOption(option.id)}
                  aria-pressed={selected}
                  className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                    selected
                      ? "border-ember/70 bg-ember/10 text-white"
                      : "border-line bg-obsidian/40 text-muted hover:border-line hover:text-white"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </section>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleBack}
            disabled={index === 0}
            className="rounded-xl border border-line px-5 py-2.5 text-sm text-muted transition-colors hover:text-white disabled:opacity-40"
          >
            Atrás
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={!current}
            className="rounded-xl bg-ember px-6 py-2.5 text-sm font-semibold text-obsidian transition-transform hover:scale-[1.02] disabled:opacity-40"
          >
            {isLast ? "Ver mi resultado" : "Siguiente"}
          </button>
        </div>
      </main>

      <PackReveal
        open={revealing}
        skills={packSkills}
        onDone={() => {
          setRevealing(false);
          router.push("/dashboard");
        }}
      />
    </>
  );
}
