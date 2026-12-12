import { SCAN_QUESTIONS, answerQuestion, evaluateScan } from "./scan";
import { getMission } from "./content";
import { buildSubmission } from "./rubric";
import type {
  AssessmentAnswer,
  AssessmentResult,
  Mission,
  Submission,
} from "./types";

/**
 * Concrete worked example used by `pnpm demo` and the test suite:
 * a professional profile answers the full SkillScan, receives a level,
 * and submits an example deliverable for the recommended mission.
 */

export const EXAMPLE_PROFILE = {
  name: "Ana Martínez",
  role: "Gerente de operaciones",
  company: "Distribuidora del Norte",
  teamSize: 24,
};

// One option per scan question, in SCAN_QUESTIONS order.
export const EXAMPLE_CHOICES = [
  "q01c",
  "q02d",
  "q03c",
  "q04d",
  "q05c",
  "q06c",
  "q07c",
  "q08c",
  "q09b",
  "q10c",
];

export const EXAMPLE_SUBMISSION = `Objetivo: automatizar el reporte semanal de inventario para que dirección decida con datos, reduciendo el tiempo de 8 horas a menos de 1 y midiendo el porcentaje de ahorro por semana.

Contexto: equipo de operaciones de una distribuidora, 24 personas, sector logístico. La audiencia es dirección general. Tono profesional y cercano. Restricción: sin jerga técnica y máximo una página.

Instrucciones: actúa como analista de operaciones senior. Formato: tabla markdown con columnas sección, dato y fuente.
1. Primero resume las cifras clave de la semana.
2. Segundo identifica riesgos de stock con su impacto.
Incluye un ejemplo de fila para que el formato quede claro.

Verificación: voy a verificar cada cifra contra el sistema de inventario, usando criterios explícitos de aceptación (checklist por sección). Probaré un caso límite con datos vacíos; si falla algo, corrijo y vuelvo a iterar.`;

export interface ExampleCase {
  profile: typeof EXAMPLE_PROFILE;
  answers: AssessmentAnswer[];
  result: AssessmentResult;
  mission: Mission;
  submission: Submission;
}

export function buildExampleCase(): ExampleCase {
  const answers = SCAN_QUESTIONS.map((question, index) =>
    answerQuestion(question, EXAMPLE_CHOICES[index]),
  );
  const result = evaluateScan({ answers, now: "2026-12-12T09:00:00.000Z" });
  const mission = getMission(result.recommendedMissionId);
  if (!mission) {
    throw new Error(
      `Example case references an unknown mission: ${result.recommendedMissionId}`,
    );
  }
  const submission = buildSubmission(mission, EXAMPLE_SUBMISSION, {
    usedMentor: false,
    now: "2026-12-12T09:30:00.000Z",
    id: "example-submission",
  });
  return { profile: EXAMPLE_PROFILE, answers, result, mission, submission };
}
