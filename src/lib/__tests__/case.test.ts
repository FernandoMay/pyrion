import { describe, expect, it } from "vitest";
import { buildExampleCase, EXAMPLE_CHOICES } from "../case";
import { SCAN_QUESTIONS } from "../scan";

describe("example evaluation case", () => {
  it("answers every scan question exactly once", () => {
    expect(EXAMPLE_CHOICES.length).toBe(SCAN_QUESTIONS.length);
  });

  it("is deterministic: same answers, same level and score", () => {
    const a = buildExampleCase();
    const b = buildExampleCase();
    expect(a.result.level).toBe(b.result.level);
    expect(a.result.rawLevel).toBe(b.result.rawLevel);
    expect(a.submission.percent).toBe(b.submission.percent);
  });

  it("produces a passing example submission with feedback per criterion", () => {
    const { submission } = buildExampleCase();
    expect(submission.passed).toBe(true);
    for (const criterion of submission.criteria) {
      expect(criterion.feedback.length).toBeGreaterThan(0);
    }
  });

  it("recommends an existing mission for the diagnosed level", () => {
    const { mission, result } = buildExampleCase();
    expect(mission.id).toBe(result.recommendedMissionId);
  });
});
