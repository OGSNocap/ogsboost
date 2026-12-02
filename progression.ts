import type { Exercise, Workout } from "../types";

export function latestForExercise(workouts: Workout[], exerciseId: string) {
  return workouts
    .filter((w) => w.exerciseId === exerciseId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
}

export function estimateOneRM(weight: number, reps: number) {
  return reps > 0 ? weight * (1 + reps / 30) : weight;
}

export function suggestNext(exercise: Exercise, workout?: Workout) {
  if (!workout || workout.sets.length === 0) return "Enregistre une première séance pour obtenir une recommandation.";
  const allAtTop = workout.sets.every((set) => set.reps >= exercise.maxReps);
  const anyBelow = workout.sets.some((set) => set.reps < exercise.minReps);
  const averageWeight = workout.sets.reduce((sum, set) => sum + set.weight, 0) / workout.sets.length;
  if (allAtTop) return `Augmente légèrement à ${round(averageWeight + exercise.increment)} kg et repars dans le bas de la fourchette.`;
  if (anyBelow) return "Garde la charge ou réduis légèrement pour retrouver une exécution propre.";
  return "Conserve cette charge et essaie de gagner 1 répétition sur une ou plusieurs séries.";
}
function round(value: number) { return Math.round(value * 10) / 10; }