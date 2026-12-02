export type Exercise = {
  id: string;
  name: string;
  muscle: string;
  unit: "kg" | "PDC";
  increment: number;
  minReps: number;
  maxReps: number;
};
export type SetEntry = { weight: number; reps: number };
export type Workout = {
  id: string;
  date: string;
  exerciseId: string;
  exerciseName: string;
  sets: SetEntry[];
  notes: string;
};