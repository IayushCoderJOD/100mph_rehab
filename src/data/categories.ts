import { Exercise, ExerciseCategory } from './types';

/**
 * Display order for the picker: the order a physio would scan a library in,
 * trunk first, then down the leg, then the odd ones out.
 */
export const EXERCISE_CATEGORIES: ExerciseCategory[] = [
  'back',
  'core',
  'hips_glutes',
  'lower_body',
  'ankle_calf',
  'upper_body',
  'mobility',
  'endurance',
  'athletic',
  'plyometrics',
];

export const CATEGORY_LABEL: Record<ExerciseCategory, string> = {
  back: 'Back Strengthening',
  core: 'Core & Trunk',
  hips_glutes: 'Hips & Glutes',
  lower_body: 'Lower Body Strength',
  ankle_calf: 'Ankle & Calf',
  upper_body: 'Shoulder & Upper Body',
  mobility: 'Mobility & Stretching',
  endurance: 'Endurance',
  athletic: 'Speed & Agility',
  plyometrics: 'Plyometrics',
};

/** Every shelf an exercise sits on. The built-in catalogue only names one. */
export function categoriesOf(exercise: Exercise): ExerciseCategory[] {
  return exercise.categories?.length ? exercise.categories : [exercise.category];
}
