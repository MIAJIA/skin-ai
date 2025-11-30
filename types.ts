export enum TimeBudget {
  MINIMAL = "Up to 3 minutes",
  MODERATE = "5–15 minutes",
  DEDICATED = "15–30 minutes"
}

export enum LifePattern {
  WEEKDAYS_BUSY = "Weekdays busy, weekends free",
  EVENINGS_BUSY = "Evenings busy, mornings free",
  SHIFT_WORK = "Irregular / Shift work",
  PARENT_LIFE = "Chaos until 8pm, then free",
  CONSISTENT = "Consistent daily schedule"
}

export type Language = 'en' | 'zh';

export interface UserInput {
  language: Language;
  facePhotos: File[];
  productPhotos: File[];
  goals: string[];
  timeBudget: TimeBudget;
  lifePattern: LifePattern;
  additionalNotes: string;
  professionalTreatments: boolean;
  devices: string[];
  // New: Feedback for regeneration
  refinementFeedback?: string;
}

// --- API Response Types ---

export interface SkinInsight {
  insight: string;
}

export interface ProductEval {
  name: string;
  reason: string;
  category: "KEEP" | "USE_SOMETIMES" | "STOP" | "ADD";
  instructions?: string; 
}

export interface RoutineStep {
  stepName: string;
  description: string;
  // New: Why this step exists
  benefit: string; 
}

export interface DailyRoutine {
  am: RoutineStep[];
  pm: RoutineStep[];
}

export interface WeeklySchedule {
  day: string;
  focus: string;
  details: string;
  // New: Why this focus for this day
  reason: string; 
}

export interface SOPStep {
  action: string;
  reason: string;
}

export interface TreatmentSOP {
  before: SOPStep[];
  dayOf: SOPStep[];
  daysAfter1to3: SOPStep[];
  daysAfter4to7: SOPStep[];
}

export interface ProTreatmentSuggestion {
  name: string;
  reason: string;
}

export interface RelaxRoutine {
  title: string;
  duration: string;
  steps: string[];
  benefit: string;
}

export interface SkinMapResponse {
  diagnosis: SkinInsight[];
  productAudit: ProductEval[];
  dailyRoutine: DailyRoutine;
  weeklyRhythm: WeeklySchedule[];
  treatmentSOP: TreatmentSOP;
  proTreatmentSuggestions?: ProTreatmentSuggestion[]; 
  relaxRoutine: RelaxRoutine;
  summaryTitle: string;
}