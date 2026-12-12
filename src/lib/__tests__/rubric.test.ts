import { describe, expect, it } from "vitest";
import { evaluateSubmission } from "@/lib/rubric";
import { MISSIONS } from "@/lib/content";

const mission = MISSIONS[0];

const STRONG_SUBMISSION = `Actúa como estratega de marketing con diez años de experiencia.

Objetivo: crear una campaña de lanzamiento para un producto de suscripción, con el fin de aumentar las pruebas gratuitas en un 20% durante el primer mes.

Contexto: el público son profesionales de 25 a 40 años que ya conocen la marca. El tono debe ser cercano y profesional, sin promesas exageradas. Restricción: no incluir testimonios inventados.

Instrucciones, paso 1: escribe tres mensajes principales en formato de tabla con las columnas mensaje, beneficio y llamada a la acción.
Paso 2: propón el calendario de dos semanas en formato de lista.
Paso 3: incluye un ejemplo de correo de 120 palabras.

Verificación: revisaré cada mensaje contra los criterios de claridad y tono, contrastaré las afirmaciones con la ficha del producto y probaré el correo con dos personas antes de enviarlo. Si falla algún criterio, ajustaré y volveré a probar.`;

describe("evaluateSubmission", () => {
  it("fails an empty submission", () => {
    const result = evaluateSubmission("   ", mission);
    expect(result.passed).toBe(false);
    expect(result.percent).toBe(0);
    expect(result.score).toBe(0);
  });

  it("fails a one-line low-effort submission", () => {
    const result = evaluateSubmission("hazme una campaña", mission);
    expect(result.passed).toBe(false);
    expect(result.percent).toBeLessThan(60);
  });

  it("passes a structured submission that covers the rubric", () => {
    const result = evaluateSubmission(STRONG_SUBMISSION, mission);
    expect(result.passed).toBe(true);
    expect(result.percent).toBeGreaterThanOrEqual(60);
    expect(result.maxScore).toBe(100);
  });

  it("is deterministic across repeated runs", () => {
    const first = evaluateSubmission(STRONG_SUBMISSION, mission);
    const second = evaluateSubmission(STRONG_SUBMISSION, mission);
    expect(first).toEqual(second);
  });

  it("returns one result per rubric criterion", () => {
    const result = evaluateSubmission(STRONG_SUBMISSION, mission);
    expect(result.criteria).toHaveLength(mission.rubric.length);
    expect(result.criteria.map((entry) => entry.id)).toEqual(
      mission.rubric.map((entry) => entry.id),
    );
  });
});
