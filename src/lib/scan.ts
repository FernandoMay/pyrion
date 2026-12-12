import type {
  AssessmentAnswer,
  AssessmentResult,
  Dimension,
  DimensionScore,
  Level,
  ScanQuestion,
} from "./types";

/**
 * Deterministic diagnostic engine.
 *
 * The engine is a pure function of the answers: the same answers always
 * produce the same level. No randomness, no model call, no clock-dependent
 * branching. The AI mentor may help the user reflect, but it never assigns
 * the level.
 */

export const LEVEL_NAMES: Record<Level, string> = {
  1: "Curioso",
  2: "Explorador",
  3: "Usuario",
  4: "Practicante",
  5: "Integrador",
  6: "Implementador",
  7: "Estratega",
};

export const LEVEL_DESCRIPTIONS: Record<Level, string> = {
  1: "Reconoce qué es la IA y dónde puede ayudar.",
  2: "Prueba herramientas y escribe instrucciones básicas.",
  3: "Produce resultados útiles con IA en tareas concretas.",
  4: "Integra IA en tareas profesionales recurrentes.",
  5: "Conecta herramientas y diseña flujos de trabajo.",
  6: "Despliega soluciones y evalúa riesgos y resultados.",
  7: "Diseña una estrategia de IA con impacto medible.",
};

export const DIMENSION_LABELS: Record<Dimension, string> = {
  discovery: "Descubrimiento",
  prompting: "Instrucciones",
  tooling: "Herramientas",
  integration: "Integración",
  verification: "Verificación",
  strategy: "Estrategia",
};

export const SCAN_QUESTIONS: ScanQuestion[] = [
  {
    id: "q01",
    dimension: "discovery",
    prompt:
      "¿Qué tanto conoces lo que la inteligencia artificial puede hacer en tu industria?",
    options: [
      { id: "q01a", label: "Casi nada, es un tema nuevo para mí.", levelSignal: 1 },
      { id: "q01b", label: "Conozco ejemplos generales, no de mi sector.", levelSignal: 3 },
      { id: "q01c", label: "Identifico varios casos de uso en mi sector.", levelSignal: 5 },
      { id: "q01d", label: "Conozco casos, límites y riesgos concretos de mi sector.", levelSignal: 7 },
    ],
  },
  {
    id: "q02",
    dimension: "discovery",
    prompt:
      "¿Qué tan claro tienes en qué tareas concretas de tu trabajo podría ayudarte la IA?",
    options: [
      { id: "q02a", label: "No sabría decir una tarea específica.", levelSignal: 1 },
      { id: "q02b", label: "Tengo una idea vaga.", levelSignal: 2 },
      { id: "q02c", label: "Tengo una lista corta de tareas candidatas.", levelSignal: 4 },
      { id: "q02d", label: "Tengo tareas priorizadas por impacto y esfuerzo.", levelSignal: 7 },
    ],
  },
  {
    id: "q03",
    dimension: "tooling",
    prompt: "¿Qué herramientas de IA has utilizado?",
    options: [
      { id: "q03a", label: "Ninguna todavía.", levelSignal: 1 },
      { id: "q03b", label: "Un asistente conversacional (tipo ChatGPT, Gemini o Claude).", levelSignal: 3 },
      { id: "q03c", label: "Asistentes más herramientas especializadas (imagen, datos, código).", levelSignal: 5 },
      { id: "q03d", label: "Varias herramientas, incluyendo APIs o integraciones.", levelSignal: 7 },
    ],
  },
  {
    id: "q04",
    dimension: "prompting",
    prompt: "¿Cómo describirías tu forma de escribir instrucciones a la IA?",
    options: [
      { id: "q04a", label: "No sé bien qué pedirle.", levelSignal: 1 },
      { id: "q04b", label: "Le pido cosas simples en lenguaje natural.", levelSignal: 2 },
      { id: "q04c", label: "Incluyo contexto y el resultado que espero.", levelSignal: 4 },
      { id: "q04d", label: "Uso plantillas de instrucciones que puedo reutilizar.", levelSignal: 6 },
      { id: "q04e", label: "Diseño instrucciones con rol, formato, criterios y ejemplos.", levelSignal: 7 },
    ],
  },
  {
    id: "q05",
    dimension: "prompting",
    prompt:
      "Necesitas convertir un informe largo en una presentación para dirección. ¿Qué haces con IA?",
    options: [
      { id: "q05a", label: "No se me ocurre cómo usarla para esto.", levelSignal: 1 },
      { id: "q05b", label: "Le pido un resumen y lo adapto yo.", levelSignal: 3 },
      { id: "q05c", label: "Le doy contexto, formato de salida y audiencia.", levelSignal: 5 },
      { id: "q05d", label: "Divido el trabajo en pasos y valido cada salida por separado.", levelSignal: 7 },
    ],
  },
  {
    id: "q06",
    dimension: "tooling",
    prompt: "¿Con qué frecuencia usas IA para producir entregables reales en tu trabajo?",
    options: [
      { id: "q06a", label: "Nunca.", levelSignal: 1 },
      { id: "q06b", label: "Lo he probado una o dos veces.", levelSignal: 3 },
      { id: "q06c", label: "Varias veces al mes.", levelSignal: 5 },
      { id: "q06d", label: "Casi todos los días.", levelSignal: 7 },
    ],
  },
  {
    id: "q07",
    dimension: "integration",
    prompt: "¿Has integrado IA en algún proceso recurrente de tu trabajo?",
    options: [
      { id: "q07a", label: "No, todo lo hago manual.", levelSignal: 1 },
      { id: "q07b", label: "Lo intenté, pero no lo mantuve.", levelSignal: 3 },
      { id: "q07c", label: "Sí, en un proceso parcial.", levelSignal: 5 },
      { id: "q07d", label: "Sí, en un flujo automatizado y repetible.", levelSignal: 7 },
    ],
  },
  {
    id: "q08",
    dimension: "verification",
    prompt: "Cuando la IA te entrega una respuesta, ¿cómo la validas?",
    options: [
      { id: "q08a", label: "No la valido, la uso tal cual.", levelSignal: 1 },
      { id: "q08b", label: "La reviso por encima.", levelSignal: 3 },
      { id: "q08c", label: "La contrasto con fuentes o con mi experiencia.", levelSignal: 5 },
      { id: "q08d", label: "Defino criterios y pruebo casos límite antes de usarla.", levelSignal: 7 },
    ],
  },
  {
    id: "q09",
    dimension: "strategy",
    prompt: "¿Has evaluado costos, riesgos o impacto de una solución de IA?",
    options: [
      { id: "q09a", label: "No lo he considerado.", levelSignal: 1 },
      { id: "q09b", label: "Lo he pensado, pero sin evaluarlo.", levelSignal: 3 },
      { id: "q09c", label: "Lo he evaluado de forma informal.", levelSignal: 5 },
      { id: "q09d", label: "Con métricas, riesgos explícitos y responsables.", levelSignal: 7 },
    ],
  },
  {
    id: "q10",
    dimension: "strategy",
    prompt: "¿Cómo se decide hoy la adopción de IA en tu organización?",
    options: [
      { id: "q10a", label: "No es un tema que se discuta.", levelSignal: 1 },
      { id: "q10b", label: "Hay iniciativas aisladas.", levelSignal: 3 },
      { id: "q10c", label: "Existe una conversación activa, sin plan formal.", levelSignal: 5 },
      { id: "q10d", label: "Hay una estrategia con objetivos y métricas.", levelSignal: 7 },
    ],
  },
];

const DIMENSIONS: Dimension[] = [
  "discovery",
  "prompting",
  "tooling",
  "integration",
  "verification",
  "strategy",
];

export function clampLevel(value: number): Level {
  const rounded = Math.round(value);
  if (rounded < 1) return 1;
  if (rounded > 7) return 7;
  return rounded as Level;
}

export function recommendedMissionForLevel(level: Level): string {
  if (level <= 3) return "mission-prompt-campaign";
  if (level <= 5) return "mission-automate-report";
  return "mission-agent-design";
}

function mean(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export interface EvaluateScanInput {
  answers: AssessmentAnswer[];
  now?: string;
}

export function evaluateScan({
  answers,
  now = new Date().toISOString(),
}: EvaluateScanInput): AssessmentResult {
  if (answers.length === 0) {
    throw new Error("evaluateScan requires at least one answer");
  }

  const rawLevel = mean(answers.map((answer) => answer.levelSignal));
  const level = clampLevel(rawLevel);

  const dimensions: DimensionScore[] = DIMENSIONS.map((dimension) => {
    const signals = answers
      .filter((answer) => answer.dimension === dimension)
      .map((answer) => answer.levelSignal);
    return { dimension, score: mean(signals) };
  }).filter((entry) => entry.score > 0);

  const ranked = [...dimensions].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.dimension.localeCompare(b.dimension);
  });

  const strengths = ranked.slice(0, 2).map((entry) => entry.dimension);
  const gaps = ranked
    .slice(-2)
    .map((entry) => entry.dimension)
    .reverse();

  return {
    level,
    rawLevel: Number(rawLevel.toFixed(2)),
    strengths,
    gaps,
    dimensions,
    recommendedMissionId: recommendedMissionForLevel(level),
    answeredAt: now,
  };
}

export function answerQuestion(
  question: ScanQuestion,
  optionId: string,
): AssessmentAnswer {
  const option = question.options.find((entry) => entry.id === optionId);
  if (!option) {
    throw new Error(`Unknown option ${optionId} for question ${question.id}`);
  }
  return {
    questionId: question.id,
    optionId: option.id,
    levelSignal: option.levelSignal,
    dimension: question.dimension,
  };
}
