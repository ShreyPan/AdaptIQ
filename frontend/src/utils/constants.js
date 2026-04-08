export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export const FITNESS_GOALS = [
  { value: 'strength', label: 'Build Strength' },
  { value: 'hypertrophy', label: 'Muscle Growth' },
  { value: 'endurance', label: 'Endurance' },
  { value: 'weight_loss', label: 'Weight Loss' },
  { value: 'general', label: 'General Fitness' },
];

export const EXPERIENCE_LEVELS = [
  { value: 'beginner', label: 'Beginner', desc: 'Less than 6 months' },
  { value: 'intermediate', label: 'Intermediate', desc: '6 months – 2 years' },
  { value: 'advanced', label: 'Advanced', desc: '2+ years' },
];

export const EQUIPMENT_OPTIONS = [
  'barbell', 'dumbbell', 'bench', 'squat rack', 'cable machine',
  'pull-up bar', 'kettlebell', 'resistance bands', 'bodyweight',
];

export const DAYS_PER_WEEK = [2, 3, 4, 5, 6];

export const RPE_SCALE = [
  { value: 6, label: '6 – Very Light' },
  { value: 7, label: '7 – Light' },
  { value: 8, label: '8 – Moderate' },
  { value: 9, label: '9 – Hard' },
  { value: 10, label: '10 – Max Effort' },
];
