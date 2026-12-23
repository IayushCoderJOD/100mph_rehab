/**
 * Field names mirror the planned Supabase/Postgres columns (snake_case) so that
 * swapping mock data for real queries is a data-source change, not a rewrite.
 */

export type UUID = string;
export type ISODate = string;

export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export type SessionStatus = 'completed' | 'scheduled' | 'upcoming' | 'rest' | 'missed';
export type ProgressionMetric = 'time' | 'reps';
export type LearnKind = 'mini_lesson' | 'longform';
export type SubscriptionStatus = 'active' | 'expired' | 'pending';

/** Roles are additive: an admin can do anything a member can, plus the back office. */
export type UserRole = 'member' | 'admin';
export type UserStatus = 'active' | 'invited' | 'suspended';

export interface User {
  id: UUID;
  full_name: string;
  email: string;
  phone: string;
  avatar_url: string | null;
  /** The program this person is on. Null for staff, who do not train here. */
  active_program_id: UUID | null;
  /** Filled in from Settings by the member, or by their coach. Each stays null until then. */
  date_of_birth: ISODate | null;
  height_cm: number | null;
  weight_kg: number | null;
  role: UserRole;
  status: UserStatus;
  member_since: ISODate;
  created_at: ISODate;
}

/**
 * An exercise a coach has prescribed to one client on top of their program.
 * It points at the shared exercise catalogue so the instructions, purpose and
 * video come along, and carries only what is specific to this person: what
 * they are being asked to do, and why the coach added it.
 */
export interface AssignedExercise {
  id: UUID;
  user_id: UUID;
  exercise_id: UUID;
  /** The staff member who prescribed it — shown to the client and audited. */
  assigned_by: UUID;
  prescription: string;
  note: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: ISODate;
}

export interface Plan {
  id: UUID;
  name: string;
  description: string;
  duration_days: number;
  /** Display-ready price, so currency and cadence stay a content decision. */
  price_label: string;
}

export interface Subscription {
  id: UUID;
  user_id: UUID;
  plan_id: UUID;
  status: SubscriptionStatus;
  started_at: ISODate;
  expires_at: ISODate;
}

export interface Program {
  id: UUID;
  name: string;
  slug: string;
  tagline: string;
  icon: string;
  created_at: ISODate;
}

export interface LearnTopic {
  id: UUID;
  title: string;
  subtitle: string;
  icon: string;
}

export interface SessionType {
  id: UUID;
  program_id: UUID;
  name: string;
  description: string;
  icon: string;
  is_primary: boolean;
  frequency_per_week: number;
  approx_duration_min: number;
}

export interface Session {
  id: UUID;
  user_id: UUID;
  program_id: UUID;
  session_type_id: UUID | null;
  scheduled_date: ISODate;
  status: SessionStatus;
  completed_at: ISODate | null;
}

export interface WeeklyScheduleEntry {
  id: UUID;
  user_id: UUID;
  program_id: UUID;
  day_of_week: DayOfWeek;
  session_type_id: UUID | null;
}

/**
 * A week of training the way the user edits it: one session type per day, or
 * null for rest. This is the editable shape; WeeklyScheduleEntry is how the
 * same thing is stored as rows.
 */
export type ScheduleMap = Record<DayOfWeek, UUID | null>;

/**
 * How the catalogue is shelved when a coach is choosing movements. Coarser
 * than `focus` (which is free text) and independent of `program_id` (a knee
 * program borrows hip and calf work all the time), so the picker can group
 * fifty exercises into a handful of headings a physio already thinks in.
 */
export type ExerciseCategory =
  | 'back'
  | 'core'
  | 'hips_glutes'
  | 'lower_body'
  | 'ankle_calf'
  | 'upper_body'
  | 'mobility'
  | 'endurance'
  | 'athletic'
  | 'plyometrics';

export interface Exercise {
  id: UUID;
  /** The program it was written for. Null for movements an admin added. */
  program_id: UUID | null;
  name: string;
  /** The first of `categories`. Read through categoriesOf(), which copes with either. */
  category: ExerciseCategory;
  /** Every shelf it sits on. Missing from the built-in catalogue. */
  categories?: ExerciseCategory[];
  /** One line on what it works, for the list and the guide subtitle. */
  focus: string;
  video_url: string | null;
  thumbnail_url: string | null;
  prerequisites: string;
  instructions: string;
  purpose: string;
  /** The sets a coach starts from when adding it to a day. From the API's library. */
  suggested_sets?: string | null;
  /** Out of the picker, still on plans that use it. From the API's library. */
  hidden?: boolean;
  /** The video file has a sound track. The bundled demos never do. */
  video_has_sound?: boolean;
  /** Members hear the video. Off, or missing, plays it muted. */
  sound_on?: boolean;
}

/** Which exercises make up a session type, in the order they are performed. */
export interface SessionExercise {
  id: UUID;
  session_type_id: UUID;
  exercise_id: UUID;
  sort_order: number;
  /** What this session asks for today, e.g. '2 x 1m holds'. */
  prescription: string;
}

/**
 * A member's training week, written by their physio: each day carries the
 * exercises to be done with a prescription for each, and notes for work with
 * no video. A day with neither is rest, and may carry the physio's own text.
 * This is what a member trains on; the program is only a focus area now.
 */
export interface WeeklyPlan {
  user_id: UUID;
  days: WeeklyPlanDays;
  /** Every day present. Optional only because an API older than this build leaves it out. */
  notes?: Partial<Record<DayOfWeek, DayNote[]>>;
  /** Only the rest days the physio wrote their own text for. */
  rest_days?: Partial<Record<DayOfWeek, RestDayText>>;
  updated_by: UUID | null;
  updated_by_name: string | null;
  updated_at: string | null;
}

export type WeeklyPlanDays = Record<DayOfWeek, PlannedLine[]>;

/** One line of a day. The exercise is inlined by the server; null if the catalogue lost it. */
export interface PlannedLine {
  exercise_id: UUID;
  sort_order: number;
  prescription: string;
  exercise: Exercise | null;
}

/** A row of work with no video behind it, such as a run or a ride. Blank cells are ''. */
export interface DayNote {
  activity: string;
  duration: string;
  intensity: string;
  note: string;
}

/** What a rest day says in place of the app's own rest text. Either part may be blank. */
export interface RestDayText {
  title: string;
  message: string;
}

/** A day's check-in as the app renders it. */
export interface CheckIn {
  id: UUID;
  date: ISODate;
  checked_in: boolean;
  /** 0 = no pain, 10 = severe. Null when the day was logged without a score. */
  pain_score: number | null;
  /** Free text: where it was felt. */
  pain_location: string | null;
}

/**
 * A named set of exercises a physio can drop onto a day of a member's week as
 * a starting point. Authored content, deliberately not tied to a program: the
 * same knee routine serves a runner and a desk worker.
 */
export interface Routine {
  id: UUID;
  name: string;
  /** One line on who it is for. */
  description: string;
  icon: string;
  approx_duration_min: number;
  exercises: RoutineExercise[];
}

/** One line of a routine: which movement, in what order, and what it asks for. */
export interface RoutineExercise {
  exercise_id: UUID;
  sort_order: number;
  prescription: string;
}

export interface SignatureExercise {
  id: UUID;
  program_id: UUID;
  name: string;
  description: string;
  is_central: boolean;
}

export interface ProgressionLevel {
  id: UUID;
  signature_exercise_id: UUID;
  name: string;
  level: number;
  goal_label: string;
  metric: ProgressionMetric;
}

export interface UserProgression {
  id: UUID;
  user_id: UUID;
  signature_exercise_id: UUID;
  current_progression_level_id: UUID;
  updated_at: ISODate;
}

export interface LearnContent {
  id: UUID;
  program_id: UUID;
  kind: LearnKind;
  title: string;
  subtitle: string;
  /** The full blurb, shown on the lesson screen rather than in the rail. */
  description: string;
  thumbnail_url: string | null;
  video_url: string | null;
  /** Runtime of the video. Null until the footage is attached. */
  duration_sec: number | null;
  sort_order: number;
}

export interface Progress {
  id: UUID;
  user_id: UUID;
  date: ISODate;
  checked_in: boolean;
  /** 0 = no pain, 10 = severe. Null when the day was logged without a score. */
  pain_score: number | null;
  /** Free text: where it was felt. */
  pain_location: string | null;
  deposits_made: number;
  workouts_completed: number;
}
