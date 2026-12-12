import type {
  CriterionResult,
  Mission,
  RubricCriterion,
  Submission,
} from "./types";

/**
 * Deterministic rubric evaluation.
 *
 * The scorer never calls a model and never uses randomness: it inspects the
 * submission for explainable signals. An AI model may add coaching on top,
 * but the awarded score is always reproducible from the text alone.
 */

interface SignalRule {
  pattern: RegExp;
  feedback: string;
}

interface CriterionRule {
  minLength: number;
  signals: SignalRule[];
}

const RULES: Record<string, CriterionRule> = {
  objective: {
    minLength: 40,
    signals: [
      {
        pattern:
          /(objetivo|meta|busco|quiero|necesito|lograr|conseguir|generar|crear|aumentar|reducir|automatizar|analizar)/i,
        feedback: "Mencionas el objetivo de forma explícita.",
      },
      {
        pattern: /(para que|para qué|con el fin de|de modo que|así que)/i,
        feedback: "Explicas para qué sirve el resultado.",
      },
      {
        pattern: /(medir|cifra|porcentaje|meta de|kpi|métrica|resultado esperado)/i,
        feedback: "Defines el resultado esperado en términos observables.",
      },
    ],
  },
  context: {
    minLength: 40,
    signals: [
      {
        pattern:
          /(público|publico|audiencia|cliente|usuario|equipo|dirección|direccion|paciente|alumno|estudiante|proveedor|stakeholder)/i,
        feedback: "Identificas a quién va dirigido.",
      },
      {
        pattern: /(industria|sector|empresa|organización|organizacion|área|area|mercado)/i,
        feedback: "Ubicas el contexto organizacional.",
      },
      {
        pattern: /(tono|estilo|formal|informal|técnico|tecnico|cercano|profesional|empático|empatico)/i,
        feedback: "Delimitas el tono o estilo esperado.",
      },
      {
        pattern: /(restricción|restriccion|límite|limite|sin|evitar|no incluir|presupuesto|plazo)/i,
        feedback: "Declaras restricciones o exclusiones.",
      },
    ],
  },
  instructions: {
    minLength: 80,
    signals: [
      {
        pattern: /(actúa como|actua como|eres un|eres una|rol de|asume el rol)/i,
        feedback: "Asignas un rol al modelo.",
      },
      {
        pattern: /(formato|estructura|secciones|tabla|lista|markdown|párrafo|parrafo|viñeta|vineta)/i,
        feedback: "Defines el formato de salida.",
      },
      {
        pattern: /(^\s*[-*\d]+[.)]?\s)|(\n\s*\n)/m,
        feedback: "La instrucción está estructurada, no es un bloque único.",
      },
      {
        pattern: /(ejemplo|incluye|considera|paso \d|primero|segundo|después|despues)/i,
        feedback: "Incluyes pasos o ejemplos concretos.",
      },
    ],
  },
  verification: {
    minLength: 40,
    signals: [
      {
        pattern: /(verificar|verifico|validar|valido|revisar|reviso|comprobar|compruebo)/i,
        feedback: "Mencionas cómo verificar el resultado.",
      },
      {
        pattern: /(criterio|criterios|rúbrica|rubrica|estándar|estandar|checklist)/i,
        feedback: "Usas criterios explícitos de aceptación.",
      },
      {
        pattern: /(probar|prueba|caso límite|caso limite|test|contrastar|fuente|comparar)/i,
        feedback: "Propones una prueba o contraste con evidencia.",
      },
      {
        pattern: /(si falla|en caso de|error|corregir|ajustar|iterar)/i,
        feedback: "Contemplas qué hacer si el resultado falla.",
      },
    ],
  },
};

function awardFor(
  criterion: RubricCriterion,
  content: string,
): CriterionResult {
  const rule = RULES[criterion.id];
  if (!rule) {
    return {
      id: criterion.id,
      label: criterion.label,
      weight: criterion.weight,
      awarded: 0,
      feedback: "Criterio sin regla de evaluación.",
    };
  }

  const trimmed = content.trim();
  const signalsHit: SignalRule[] = [];

  if (trimmed.length >= rule.minLength) {
    signalsHit.push({
      pattern: /./,
      feedback: "La entrega tiene suficiente desarrollo.",
    });
  }

  for (const signal of rule.signals) {
    if (signal.pattern.test(trimmed)) {
      signalsHit.push(signal);
    }
  }

  const ratio = signalsHit.length / (rule.signals.length + 1);
  const awarded = Math.round(criterion.weight * ratio);

  const feedback =
    signalsHit.length === 0
      ? "Falta desarrollo en este criterio."
      : signalsHit.map((signal) => signal.feedback).join(" ");

  return {
    id: criterion.id,
    label: criterion.label,
    weight: criterion.weight,
    awarded,
    feedback,
  };
}

export interface EvaluationOutcome {
  score: number;
  maxScore: number;
  percent: number;
  passed: boolean;
  criteria: CriterionResult[];
}

export function evaluateSubmission(
  content: string,
  mission: Mission,
): EvaluationOutcome {
  const criteria = mission.rubric.map((criterion) =>
    awardFor(criterion, content),
  );
  const score = criteria.reduce((total, entry) => total + entry.awarded, 0);
  const maxScore = mission.rubric.reduce(
    (total, entry) => total + entry.weight,
    0,
  );
  const percent = maxScore === 0 ? 0 : Math.round((score / maxScore) * 100);

  return {
    score,
    maxScore,
    percent,
    passed: percent >= 60,
    criteria,
  };
}

export function buildSubmission(
  mission: Mission,
  content: string,
  options: { usedMentor: boolean; now?: string; id?: string },
): Submission {
  const outcome = evaluateSubmission(content, mission);
  const now = options.now ?? new Date().toISOString();
  return {
    id: options.id ?? `${mission.id}:${now}`,
    missionId: mission.id,
    content,
    score: outcome.score,
    maxScore: outcome.maxScore,
    percent: outcome.percent,
    passed: outcome.passed,
    criteria: outcome.criteria,
    usedMentor: options.usedMentor,
    createdAt: now,
  };
}
