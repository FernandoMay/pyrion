import type { ProgressEvent, ProgressEventType, PyrionState } from "./types";

export const XP_VALUES: Record<ProgressEventType, number> = {
  diagnosis: 50,
  lesson: 20,
  mission: 100,
  evidence: 50,
  path: 150,
};

/**
 * Event identity is derived from (profile, type, ref). Adding the same event
 * twice is a no-op, so reloading the page or resending a request can never
 * duplicate a reward.
 */
export function eventId(
  profileId: string,
  type: ProgressEventType,
  refId: string,
): string {
  return `${profileId}:${type}:${refId}`;
}

export function makeEvent(
  profileId: string,
  type: ProgressEventType,
  refId: string,
  options: { xp?: number; now?: string } = {},
): ProgressEvent {
  return {
    id: eventId(profileId, type, refId),
    type,
    refId,
    xp: options.xp ?? XP_VALUES[type],
    createdAt: options.now ?? new Date().toISOString(),
  };
}

export function totalXp(state: PyrionState): number {
  return state.events.reduce((sum, event) => sum + event.xp, 0);
}

/**
 * Adds an event if its id is new. XP is always recomputed from the event log,
 * so it stays consistent with the source of truth.
 *
 * Note: XP never changes the professional level. Level is produced only by the
 * assessment; XP is a motivational signal, not a certification.
 */
export function addEvent(
  state: PyrionState,
  event: ProgressEvent,
): PyrionState {
  if (state.events.some((existing) => existing.id === event.id)) {
    return state;
  }
  const events = [...state.events, event];
  return { ...state, events, xp: events.reduce((sum, item) => sum + item.xp, 0) };
}

export function hasEvent(state: PyrionState, id: string): boolean {
  return state.events.some((event) => event.id === id);
}

export function xpToNextLevel(xp: number): { current: number; target: number; percent: number } {
  const step = 200;
  const current = xp % step;
  const percent = Math.min(100, Math.round((current / step) * 100));
  return { current, target: step, percent };
}
