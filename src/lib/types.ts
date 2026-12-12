export type Level = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type SkillCategory =
  | "prompting"
  | "research"
  | "data"
  | "automation"
  | "development"
  | "agents"
  | "strategy";

export type Dimension =
  | "discovery"
  | "prompting"
  | "tooling"
  | "integration"
  | "verification"
  | "strategy";

export type CardState = "locked" | "available" | "mastered";

export type MissionState =
  | "locked"
  | "available"
  | "in_progress"
  | "pending_review"
  | "completed";

export type Rarity = "common" | "special" | "epic";

export type CreatureStage = "spark" | "evolved";

export interface Profile {
  id: string;
  name: string;
  industry: string;
  role: string;
  goal: string;
  createdAt: string;
}

export interface ScanOption {
  id: string;
  label: string;
  levelSignal: Level;
}

export interface ScanQuestion {
  id: string;
  dimension: Dimension;
  prompt: string;
  options: ScanOption[];
}

export interface AssessmentAnswer {
  questionId: string;
  optionId: string;
  levelSignal: Level;
  dimension: Dimension;
}

export interface DimensionScore {
  dimension: Dimension;
  score: number;
}

export interface AssessmentResult {
  level: Level;
  rawLevel: number;
  strengths: Dimension[];
  gaps: Dimension[];
  dimensions: DimensionScore[];
  recommendedMissionId: string;
  answeredAt: string;
}

export interface RubricCriterion {
  id: string;
  label: string;
  weight: number;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  rarity: Rarity;
  levelRequired: Level;
  description: string;
  evidenceHint: string;
  missionId?: string;
}

export interface Mission {
  id: string;
  title: string;
  category: SkillCategory;
  level: Level;
  objective: string;
  brief: string;
  steps: string[];
  exampleByIndustry: Record<string, string>;
  rubric: RubricCriterion[];
  xp: number;
  rewardSkillId: string;
  available: boolean;
}

export interface CriterionResult {
  id: string;
  label: string;
  weight: number;
  awarded: number;
  feedback: string;
}

export interface Submission {
  id: string;
  missionId: string;
  content: string;
  score: number;
  maxScore: number;
  percent: number;
  passed: boolean;
  criteria: CriterionResult[];
  usedMentor: boolean;
  createdAt: string;
}

export type ProgressEventType =
  | "diagnosis"
  | "lesson"
  | "mission"
  | "evidence"
  | "path";

export interface ProgressEvent {
  id: string;
  type: ProgressEventType;
  refId: string;
  xp: number;
  createdAt: string;
}

export interface PyrionState {
  version: 1;
  profile: Profile | null;
  assessment: AssessmentResult | null;
  xp: number;
  cards: Record<string, CardState>;
  missions: Record<string, MissionState>;
  submissions: Submission[];
  events: ProgressEvent[];
  creatureStage: CreatureStage;
  openedPacks: number;
}

export interface MentorMessage {
  role: "user" | "assistant";
  content: string;
}

export interface MentorRequest {
  missionId: string;
  message: string;
  history?: MentorMessage[];
}

export interface MentorResponse {
  reply: string;
  fallback: boolean;
}
