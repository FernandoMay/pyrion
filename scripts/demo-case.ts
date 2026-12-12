/**
 * Caso de evaluación concreto, sin UI: corre los motores reales de PYRION.
 * Ejecutar: pnpm demo
 */
import { buildExampleCase } from "../src/lib/case";
import {
  DIMENSION_LABELS,
  LEVEL_DESCRIPTIONS,
  LEVEL_NAMES,
  SCAN_QUESTIONS,
} from "../src/lib/scan";

const { profile, answers, result, mission, submission } = buildExampleCase();
const line = "─".repeat(62);

console.log(`\n${line}\nPYRION · caso de evaluación de ejemplo\n${line}`);
console.log(
  `Perfil: ${profile.name} · ${profile.role} · ${profile.company} (equipo de ${profile.teamSize})\n`,
);

console.log("1) SkillScan (10 respuestas)");
answers.forEach((answer, index) => {
  const question = SCAN_QUESTIONS[index];
  const option = question.options.find((entry) => entry.id === answer.optionId);
  console.log(`   ${question.id}: ${option?.label ?? answer.optionId}`);
});

console.log("\n2) Diagnóstico determinista");
console.log(
  `   Nivel ${result.level}/7 · ${LEVEL_NAMES[result.level]} (raw ${result.rawLevel})`,
);
console.log(`   ${LEVEL_DESCRIPTIONS[result.level]}`);
console.log(
  `   Fortalezas: ${result.strengths.map((d) => DIMENSION_LABELS[d]).join(", ")}`,
);
console.log(
  `   Brechas:    ${result.gaps.map((d) => DIMENSION_LABELS[d]).join(", ")}`,
);

console.log(`\n3) Misión recomendada: ${mission.title} (${mission.id})`);

console.log("\n4) Entrega de ejemplo evaluada por rúbrica");
for (const criterion of submission.criteria) {
  console.log(`   ${criterion.label}: ${criterion.awarded}/${criterion.weight}`);
  console.log(`     ${criterion.feedback}`);
}
console.log(
  `\n   Score: ${submission.score}/${submission.maxScore} (${submission.percent}%) · ${submission.passed ? "APROBADO ✅" : "no aprueba"}`,
);
console.log(
  `\n${line}\nDeterminismo: las mismas respuestas producen el mismo nivel y score.\n`,
);
