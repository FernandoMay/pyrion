import { describe, expect, it } from "vitest";
import {
  answerQuestion,
  evaluateScan,
  recommendedMissionForLevel,
  SCAN_QUESTIONS,
} from "@/lib/scan";
import type { AssessmentAnswer } from "@/lib/types";

function buildAnswers(pick: "first" | "last"): AssessmentAnswer[] {
  return SCAN_QUESTIONS.map((question) => {
    const option =
      pick === "first"
        ? question.options[0]
        : question.options[question.options.length - 1];
    return answerQuestion(question, option.id);
  });
}

describe("evaluateScan", () => {
  it("assigns level 1 when every answer is the lowest signal", () => {
    const result = evaluateScan({ answers: buildAnswers("first") });
    expect(result.level).toBe(1);
    expect(result.rawLevel).toBe(1);
  });

  it("assigns level 7 when every answer is the highest signal", () => {
    const result = evaluateScan({ answers: buildAnswers("last") });
    expect(result.level).toBe(7);
    expect(result.rawLevel).toBe(7);
  });

  it("is deterministic for identical answers", () => {
    const answers = buildAnswers("last");
    const first = evaluateScan({ answers, now: "2026-10-20T00:00:00.000Z" });
    const second = evaluateScan({ answers, now: "2026-10-20T00:00:00.000Z" });
    expect(first).toEqual(second);
  });

  it("rounds the mean to the nearest level", () => {
    const answers = buildAnswers("first").map((answer, index) =>
      index < 5 ? { ...answer, levelSignal: 7 as const } : answer,
    );
    const result = evaluateScan({ answers });
    expect(result.rawLevel).toBe(4);
    expect(result.level).toBe(4);
  });

  it("identifies strengths and gaps per dimension", () => {
    const answers = buildAnswers("first").map((answer) =>
      answer.dimension === "discovery"
        ? { ...answer, levelSignal: 7 as const }
        : answer,
    );
    const result = evaluateScan({ answers });
    expect(result.strengths).toContain("discovery");
    expect(result.gaps).not.toContain("discovery");
  });

  it("rejects an empty answer set", () => {
    expect(() => evaluateScan({ answers: [] })).toThrow();
  });
});

describe("recommendedMissionForLevel", () => {
  it("maps levels to a mission", () => {
    expect(recommendedMissionForLevel(2)).toBe("mission-prompt-campaign");
    expect(recommendedMissionForLevel(4)).toBe("mission-automate-report");
    expect(recommendedMissionForLevel(7)).toBe("mission-agent-design");
  });
});
