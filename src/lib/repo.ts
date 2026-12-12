import type { MissionState, PyrionState } from "./types";
import { MISSIONS } from "./content";

export const STORAGE_KEY = "pyrion:v1";
export const STATE_VERSION = 1 as const;

export function emptyState(): PyrionState {
  const missions: Record<string, MissionState> = {};
  for (const mission of MISSIONS) {
    missions[mission.id] = "available";
  }
  return {
    version: STATE_VERSION,
    profile: null,
    assessment: null,
    xp: 0,
    cards: {},
    missions,
    submissions: [],
    events: [],
    creatureStage: "spark",
    openedPacks: 0,
  };
}

export interface PyrionRepository {
  load(): PyrionState | null;
  save(state: PyrionState): void;
  clear(): void;
}

function isPyrionState(value: unknown): value is PyrionState {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Partial<PyrionState>;
  return (
    candidate.version === STATE_VERSION &&
    typeof candidate.xp === "number" &&
    typeof candidate.cards === "object" &&
    typeof candidate.missions === "object" &&
    Array.isArray(candidate.events) &&
    Array.isArray(candidate.submissions)
  );
}

export const localStorageRepository: PyrionRepository = {
  load() {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed: unknown = JSON.parse(raw);
      if (!isPyrionState(parsed)) {
        window.localStorage.removeItem(STORAGE_KEY);
        return null;
      }
      return { ...emptyState(), ...parsed };
    } catch {
      return null;
    }
  },
  save(state) {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage may be full or blocked (private mode). The session keeps
      // working in memory; we never crash the demo for a persistence failure.
    }
  },
  clear() {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  },
};
