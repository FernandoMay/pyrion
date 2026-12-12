"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  AssessmentAnswer,
  AssessmentResult,
  Level,
  Profile,
  PyrionState,
  Submission,
} from "./types";
import { evaluateScan, LEVEL_NAMES } from "./scan";
import { emptyState, localStorageRepository } from "./repo";
import { buildSubmission } from "./rubric";
import { addEvent, makeEvent } from "./xp";
import { getMission, starterPackForLevel } from "./content";

interface PyrionContextValue {
  state: PyrionState;
  isHydrated: boolean;
  level: Level | null;
  levelName: string | null;
  hasProfile: boolean;
  saveProfile: (input: Omit<Profile, "id" | "createdAt">) => void;
  completeAssessment: (answers: AssessmentAnswer[]) => AssessmentResult;
  openPack: () => void;
  startMission: (missionId: string) => void;
  submitMission: (
    missionId: string,
    content: string,
    usedMentor: boolean,
  ) => Submission | null;
  resetDemo: () => void;
}

const PyrionContext = createContext<PyrionContextValue | null>(null);

function createId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `profile-${Date.now()}`;
}

export function PyrionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PyrionState>(emptyState);
  const [isHydrated, setIsHydrated] = useState(false);

  // Reading localStorage during render would produce a server/client mismatch,
  // so hydration must happen after mount. This is the external-store case the
  // rule allows, not a derived-state loop.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const stored = localStorageRepository.load();
    if (stored) {
      setState(stored);
    }
    setIsHydrated(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!isHydrated) return;
    localStorageRepository.save(state);
  }, [state, isHydrated]);

  const saveProfile = useCallback(
    (input: Omit<Profile, "id" | "createdAt">) => {
      setState((previous) => ({
        ...previous,
        profile: {
          ...input,
          id: previous.profile?.id ?? createId(),
          createdAt: previous.profile?.createdAt ?? new Date().toISOString(),
        },
      }));
    },
    [],
  );

  const completeAssessment = useCallback((answers: AssessmentAnswer[]) => {
    const result = evaluateScan({ answers });
    setState((previous) => {
      const profileId = previous.profile?.id;
      if (!profileId) return previous;
      const diagnosisEvent = makeEvent(
        profileId,
        "diagnosis",
        result.recommendedMissionId,
      );
      return addEvent({ ...previous, assessment: result }, diagnosisEvent);
    });
    return result;
  }, []);

  const openPack = useCallback(() => {
    setState((previous) => {
      if (!previous.assessment) return previous;
      if (previous.openedPacks > 0) return previous;
      const cards = { ...previous.cards };
      for (const skillId of starterPackForLevel(previous.assessment.level)) {
        cards[skillId] = "available";
      }
      return { ...previous, cards, openedPacks: previous.openedPacks + 1 };
    });
  }, []);

  const startMission = useCallback((missionId: string) => {
    setState((previous) => {
      if (previous.missions[missionId] === "completed") return previous;
      return {
        ...previous,
        missions: { ...previous.missions, [missionId]: "in_progress" },
      };
    });
  }, []);

  const submitMission = useCallback(
    (missionId: string, content: string, usedMentor: boolean) => {
      const mission = getMission(missionId);
      if (!mission) return null;

      const submission = buildSubmission(mission, content, { usedMentor });

      setState((previous) => {
        const profileId = previous.profile?.id;
        if (!profileId) return previous;

        let next: PyrionState = {
          ...previous,
          submissions: [...previous.submissions, submission],
          missions: {
            ...previous.missions,
            [missionId]: submission.passed ? "completed" : "in_progress",
          },
        };

        next = addEvent(
          next,
          makeEvent(profileId, "mission", missionId, {
            xp: mission.xp,
          }),
        );

        if (submission.passed) {
          next = addEvent(
            next,
            makeEvent(profileId, "evidence", submission.id, {
              xp: 50,
            }),
          );
          next = {
            ...next,
            cards: {
              ...next.cards,
              [mission.rewardSkillId]: "mastered",
            },
            creatureStage: "evolved",
          };
        }

        return next;
      });

      return submission;
    },
    [],
  );

  const resetDemo = useCallback(() => {
    localStorageRepository.clear();
    setState(emptyState());
  }, []);

  const value = useMemo<PyrionContextValue>(() => {
    const level = state.assessment?.level ?? null;
    return {
      state,
      isHydrated,
      level,
      levelName: level ? LEVEL_NAMES[level] : null,
      hasProfile: Boolean(state.profile),
      saveProfile,
      completeAssessment,
      openPack,
      startMission,
      submitMission,
      resetDemo,
    };
  }, [
    state,
    isHydrated,
    saveProfile,
    completeAssessment,
    openPack,
    startMission,
    submitMission,
    resetDemo,
  ]);

  return (
    <PyrionContext.Provider value={value}>{children}</PyrionContext.Provider>
  );
}

export function usePyrion(): PyrionContextValue {
  const context = useContext(PyrionContext);
  if (!context) {
    throw new Error("usePyrion must be used inside a PyrionProvider");
  }
  return context;
}
