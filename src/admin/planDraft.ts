import { UpdatePlanPayload } from '@/api';
import {
  DayNote,
  DayOfWeek,
  Exercise,
  RestDayText,
  Routine,
  WEEK_DAYS,
  WeeklyPlan,
  mock,
  notesOn,
  restTextOn,
} from '@/data';

/** One line as the coach edits it. Prescription may still be blank mid-edit. */
export type PlanDraftLine = {
  exercise_id: string;
  prescription: string;
  /** Saved earlier, but the library no longer has it (removed by hand), so the server refuses the week. */
  gone?: boolean;
};

/**
 * The week under edit, every day present. A day with no lines and no notes is
 * rest. Its text stays in the draft while the day has work, so taking the work
 * off again brings back what the coach wrote; only a rest day sends it.
 */
export type PlanDraft = {
  days: Record<DayOfWeek, PlanDraftLine[]>;
  notes: Record<DayOfWeek, DayNote[]>;
  rest: Record<DayOfWeek, RestDayText>;
};

/** The server refuses more than this on a day. */
export const MAX_NOTES_PER_DAY = 10;

function perDay<T>(make: (day: DayOfWeek) => T): Record<DayOfWeek, T> {
  return Object.fromEntries(WEEK_DAYS.map((day) => [day, make(day)])) as Record<DayOfWeek, T>;
}

export const blankNote = (): DayNote => ({ activity: '', duration: '', intensity: '', note: '' });
const blankRest = (): RestDayText => ({ title: '', message: '' });

export function emptyDraft(): PlanDraft {
  return { days: perDay(() => []), notes: perDay(() => []), rest: perDay(blankRest) };
}

export function draftFromPlan(plan: WeeklyPlan | null): PlanDraft {
  if (!plan) return emptyDraft();
  return {
    days: perDay((day) =>
      [...(plan.days[day] ?? [])]
        .sort((a, b) => a.sort_order - b.sort_order)
        .map(({ exercise_id, prescription, exercise }) => ({ exercise_id, prescription, gone: !exercise }))
    ),
    notes: perDay((day) => notesOn(plan, day).map((row) => ({ ...blankNote(), ...row }))),
    rest: perDay((day) => ({ ...blankRest(), ...restTextOn(plan, day) })),
  };
}

const isBlankNote = (row: DayNote) =>
  !row.activity.trim() && !row.duration.trim() && !row.intensity.trim() && !row.note.trim();

/** A row added and never typed in is not work. */
function filledNotes(draft: PlanDraft, day: DayOfWeek): DayNote[] {
  return draft.notes[day].filter((row) => !isBlankNote(row));
}

/** A day with only a run on it is still a training day. */
export function dayHasWork(draft: PlanDraft, day: DayOfWeek): boolean {
  return draft.days[day].length > 0 || filledNotes(draft, day).length > 0;
}

export function hasRestText(draft: PlanDraft, day: DayOfWeek): boolean {
  return !!(draft.rest[day].title.trim() || draft.rest[day].message.trim());
}

/** Only days with work go in days and notes — the server treats a missing day as rest. */
export function draftToPayload(draft: PlanDraft): UpdatePlanPayload {
  const payload: UpdatePlanPayload = { days: {}, notes: {}, rest_days: {} };
  for (const day of WEEK_DAYS) {
    if (draft.days[day].length > 0) {
      payload.days[day] = draft.days[day].map((line) => ({
        exercise_id: line.exercise_id,
        prescription: line.prescription.trim(),
      }));
    }
    const notes = filledNotes(draft, day);
    if (notes.length > 0) {
      payload.notes[day] = notes.map((row) => ({
        activity: row.activity.trim(),
        duration: row.duration.trim(),
        intensity: row.intensity.trim(),
        note: row.note.trim(),
      }));
    }
    if (!dayHasWork(draft, day) && hasRestText(draft, day)) {
      payload.rest_days[day] = { title: draft.rest[day].title.trim(), message: draft.rest[day].message.trim() };
    }
  }
  return payload;
}

/** Nothing to save: no work and no rest-day text on any day. */
export function draftIsEmpty(draft: PlanDraft): boolean {
  return WEEK_DAYS.every((day) => !dayHasWork(draft, day) && !hasRestText(draft, day));
}

export function trainingDayCount(draft: PlanDraft): number {
  return WEEK_DAYS.filter((day) => dayHasWork(draft, day)).length;
}

/** Days whose lines are missing a prescription, which the server refuses. */
export function daysMissingPrescriptions(draft: PlanDraft): DayOfWeek[] {
  return WEEK_DAYS.filter((day) => draft.days[day].some((line) => line.prescription.trim().length === 0));
}

/** Lines whose exercise the library no longer has, in week order. The server names none of them, so the screen does. */
export function goneExercises(draft: PlanDraft): { day: DayOfWeek; exercise_id: string }[] {
  return WEEK_DAYS.flatMap((day) =>
    draft.days[day].filter((line) => line.gone).map((line) => ({ day, exercise_id: line.exercise_id }))
  );
}

/** Days with a note row that has something in it but no activity, which the server refuses. */
export function daysMissingActivity(draft: PlanDraft): DayOfWeek[] {
  return WEEK_DAYS.filter((day) => filledNotes(draft, day).some((row) => !row.activity.trim()));
}

/** Compared as they would be sent, so spaces and untouched rows are not changes. */
export function draftEquals(a: PlanDraft, b: PlanDraft): boolean {
  return JSON.stringify(draftToPayload(a)) === JSON.stringify(draftToPayload(b));
}

// ------------------------------------------------------------------ edits
//
// Every edit returns a new draft, so a screen can hold it in state and diff it
// against what was loaded to know whether there is anything to save.

function withLines(draft: PlanDraft, day: DayOfWeek, lines: PlanDraftLine[]): PlanDraft {
  return { ...draft, days: { ...draft.days, [day]: lines } };
}

function withNotes(draft: PlanDraft, day: DayOfWeek, notes: DayNote[]): PlanDraft {
  return { ...draft, notes: { ...draft.notes, [day]: notes } };
}

export function addExercises(
  draft: PlanDraft,
  day: DayOfWeek,
  exerciseIds: string[],
  routines: Routine[],
  exercises: Exercise[] = []
): PlanDraft {
  const existing = new Set(draft.days[day].map((line) => line.exercise_id));
  const added = exerciseIds
    .filter((id) => !existing.has(id))
    .map((id) => ({ exercise_id: id, prescription: suggestedPrescription(id, routines, exercises) }));
  return withLines(draft, day, [...draft.days[day], ...added]);
}

export function removeLine(draft: PlanDraft, day: DayOfWeek, index: number): PlanDraft {
  return withLines(draft, day, draft.days[day].filter((_, i) => i !== index));
}

export function moveLine(draft: PlanDraft, day: DayOfWeek, index: number, delta: -1 | 1): PlanDraft {
  const lines = [...draft.days[day]];
  const target = index + delta;
  if (target < 0 || target >= lines.length) return draft;
  [lines[index], lines[target]] = [lines[target], lines[index]];
  return withLines(draft, day, lines);
}

export function setPrescription(
  draft: PlanDraft,
  day: DayOfWeek,
  index: number,
  prescription: string
): PlanDraft {
  return withLines(
    draft,
    day,
    draft.days[day].map((line, i) => (i === index ? { ...line, prescription } : line))
  );
}

/** Takes the exercises and notes off; any rest-day text written earlier shows again. */
export function clearDay(draft: PlanDraft, day: DayOfWeek): PlanDraft {
  return withNotes(withLines(draft, day, []), day, []);
}

/** Replaces the day's exercises with a routine's — a starting point the coach then tunes. */
export function applyRoutine(draft: PlanDraft, day: DayOfWeek, routine: Routine): PlanDraft {
  const lines = [...routine.exercises]
    .sort((a, b) => a.sort_order - b.sort_order)
    .map(({ exercise_id, prescription }) => ({ exercise_id, prescription }));
  return withLines(draft, day, lines);
}

/** The whole day: exercises, notes and rest-day text. */
export function copyDay(draft: PlanDraft, from: DayOfWeek, to: DayOfWeek[]): PlanDraft {
  const next: PlanDraft = { days: { ...draft.days }, notes: { ...draft.notes }, rest: { ...draft.rest } };
  for (const day of to) {
    if (day === from) continue;
    next.days[day] = draft.days[from].map((line) => ({ ...line }));
    next.notes[day] = draft.notes[from].map((row) => ({ ...row }));
    next.rest[day] = { ...draft.rest[from] };
  }
  return next;
}

export function addNote(draft: PlanDraft, day: DayOfWeek): PlanDraft {
  if (draft.notes[day].length >= MAX_NOTES_PER_DAY) return draft;
  return withNotes(draft, day, [...draft.notes[day], blankNote()]);
}

export function setNoteCell(
  draft: PlanDraft,
  day: DayOfWeek,
  index: number,
  column: keyof DayNote,
  value: string
): PlanDraft {
  return withNotes(
    draft,
    day,
    draft.notes[day].map((row, i) => (i === index ? { ...row, [column]: value } : row))
  );
}

export function removeNote(draft: PlanDraft, day: DayOfWeek, index: number): PlanDraft {
  return withNotes(draft, day, draft.notes[day].filter((_, i) => i !== index));
}

export function setRestText(draft: PlanDraft, day: DayOfWeek, text: Partial<RestDayText>): PlanDraft {
  return { ...draft, rest: { ...draft.rest, [day]: { ...draft.rest[day], ...text } } };
}

/**
 * A prescription to start from when an exercise is added by hand: the sets
 * the library holds for that movement (an admin can edit them), else the ones
 * authored in the app, else whatever a routine says, else blank to fill in.
 */
export function suggestedPrescription(exerciseId: string, routines: Routine[], exercises: Exercise[] = []): string {
  const fromLibrary = exercises.find((exercise) => exercise.id === exerciseId)?.suggested_sets;
  if (fromLibrary) return fromLibrary;
  const authored = mock.suggestedSets[exerciseId];
  if (authored) return authored;
  for (const routine of routines) {
    const line = routine.exercises.find((e) => e.exercise_id === exerciseId);
    if (line) return line.prescription;
  }
  return '';
}

/** Lines resolved against the catalogue, in order, for rendering. */
export function resolveLines(
  lines: PlanDraftLine[],
  exercises: Exercise[]
): { line: PlanDraftLine; exercise: Exercise | null }[] {
  return lines.map((line) => ({
    line,
    exercise: exercises.find((e) => e.id === line.exercise_id) ?? null,
  }));
}
