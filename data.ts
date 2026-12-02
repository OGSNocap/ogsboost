import type { Exercise, Workout } from "./types";

export const exercises: Exercise[] = [
  { id: "bench", name: "Développé couché", muscle: "Pectoraux", unit: "kg", increment: 2.5, minReps: 6, maxReps: 8 },
  { id: "incline", name: "Développé incliné haltères", muscle: "Pectoraux", unit: "kg", increment: 2, minReps: 8, maxReps: 10 },
  { id: "tbar", name: "Rowing T-Bar", muscle: "Dos", unit: "kg", increment: 2.5, minReps: 8, maxReps: 10 },
  { id: "pullup", name: "Tractions", muscle: "Dos", unit: "PDC", increment: 1, minReps: 4, maxReps: 6 },
  { id: "legpress", name: "Presse à cuisses", muscle: "Jambes", unit: "kg", increment: 5, minReps: 10, maxReps: 12 },
  { id: "ohp", name: "Développé militaire", muscle: "Épaules", unit: "kg", increment: 2, minReps: 8, maxReps: 10 },
  { id: "curl", name: "Curl incliné", muscle: "Biceps", unit: "kg", increment: 1, minReps: 10, maxReps: 12 },
];

export const starterWorkouts: Workout[] = [
  { id: "demo-1", date: new Date(Date.now() - 6 * 86400000).toISOString(), exerciseId: "bench", exerciseName: "Développé couché", sets: [{weight: 90,reps:8},{weight:90,reps:7},{weight:90,reps:6}], notes: "Exemple — remplace par tes vraies performances." },
  { id: "demo-2", date: new Date(Date.now() - 3 * 86400000).toISOString(), exerciseId: "tbar", exerciseName: "Rowing T-Bar", sets: [{weight:50,reps:10},{weight:50,reps:9},{weight:50,reps:8}], notes: "Exemple — remplace par tes vraies performances." },
  { id: "demo-3", date: new Date().toISOString(), exerciseId: "legpress", exerciseName: "Presse à cuisses", sets: [{weight:140,reps:12},{weight:140,reps:11},{weight:140,reps:10}], notes: "Exemple — remplace par tes vraies performances." }
];