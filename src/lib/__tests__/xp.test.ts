import { describe, expect, it } from "vitest";
import { emptyState } from "@/lib/repo";
import { addEvent, eventId, makeEvent, totalXp, XP_VALUES } from "@/lib/xp";

describe("xp events", () => {
  it("adds XP for a new event", () => {
    const state = emptyState();
    const next = addEvent(state, makeEvent("p1", "mission", "m1"));
    expect(totalXp(next)).toBe(XP_VALUES.mission);
    expect(next.xp).toBe(XP_VALUES.mission);
  });

  it("ignores a duplicate event so rewards cannot be farmed", () => {
    const state = emptyState();
    const event = makeEvent("p1", "mission", "m1");
    const once = addEvent(state, event);
    const twice = addEvent(once, event);
    expect(twice.events).toHaveLength(1);
    expect(twice.xp).toBe(XP_VALUES.mission);
  });

  it("uses a stable event identity", () => {
    expect(eventId("p1", "mission", "m1")).toBe("p1:mission:m1");
    const a = makeEvent("p1", "mission", "m1", { now: "2026-01-01T00:00:00Z" });
    const b = makeEvent("p1", "mission", "m1", { now: "2026-01-02T00:00:00Z" });
    expect(a.id).toBe(b.id);
  });

  it("never changes the assessment level", () => {
    const state = emptyState();
    const next = addEvent(state, makeEvent("p1", "path", "path-1"));
    expect(next.assessment).toBeNull();
  });
});
