export type FitnessPlan = {
  id: string;
  name: string;
  isActive: boolean;
  workoutPlan: {
    schedule: string[];
    exercises: {
      day: string;
      routines: { name: string; sets: number; reps: number; description?: string }[];
    }[];
  };
  dietPlan: {
    dailyCalories: number;
    meals: { name: string; foods: string[] }[];
  };
};

export const PLANS_STORAGE_KEY = "codeflex-fitness-plans";
