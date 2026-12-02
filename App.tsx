import { useMemo, useState } from "react";
import { Activity, ArrowUpRight, Dumbbell, Flame, Plus, Target, TrendingUp, Trophy, X, CalendarDays, ChevronDown, Trash2 } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { exercises, starterWorkouts } from "./data";
import { estimateOneRM, latestForExercise, suggestNext } from "./lib/progression";
import type { Workout } from "./types";

const STORAGE_KEY = "ogs-boost-workouts-v2";
function loadWorkouts(): Workout[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) as Workout[] : starterWorkouts;
  } catch { return starterWorkouts; }
}
const dateLabel = (value: string) => new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "short" }).format(new Date(value));

export default function App() {
  const [workouts, setWorkouts] = useState<Workout[]>(loadWorkouts);
  const [selectedId, setSelectedId] = useState(exercises[0].id);
  const [modalOpen, setModalOpen] = useState(false);
  const [exerciseId, setExerciseId] = useState(exercises[0].id);
  const [sets, setSets] = useState([{ weight: "60", reps: "8" }, { weight: "60", reps: "8" }, { weight: "60", reps: "8" }]);
  const [notes, setNotes] = useState("");
  const [toast, setToast] = useState("");

  const selectedExercise = exercises.find((e) => e.id === selectedId) ?? exercises[0];
  const latest = latestForExercise(workouts, selectedId);
  const allSets = workouts.flatMap((w) => w.sets);
  const totalVolume = allSets.reduce((sum, set) => sum + set.weight * set.reps, 0);
  const bestRM = allSets.length ? Math.max(...allSets.map((set) => estimateOneRM(set.weight, set.reps))) : 0;
  const chartData = workouts.filter((w) => w.exerciseId === selectedId).sort((a,b) => new Date(a.date).getTime()-new Date(b.date).getTime()).map((w) => ({
    date: dateLabel(w.date), charge: Math.max(...w.sets.map((s) => s.weight)), volume: w.sets.reduce((sum,s) => sum+s.weight*s.reps,0)
  }));
  const recent = useMemo(() => [...workouts].sort((a,b) => new Date(b.date).getTime()-new Date(a.date).getTime()).slice(0,5), [workouts]);

  function persist(next: Workout[]) {
    setWorkouts(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  function saveWorkout() {
    const exercise = exercises.find((e) => e.id === exerciseId)!;
    const validSets = sets.map((s) => ({ weight: Number(s.weight), reps: Number(s.reps) })).filter((s) => Number.isFinite(s.weight) && s.weight >= 0 && Number.isFinite(s.reps) && s.reps > 0);
    if (!validSets.length) { setToast("Ajoute au moins une série valide."); return; }
    const workout: Workout = { id: crypto.randomUUID(), date: new Date().toISOString(), exerciseId, exerciseName: exercise.name, sets: validSets, notes };
    persist([workout, ...workouts]);
    setSelectedId(exerciseId);
    setModalOpen(false);
    setNotes("");
    setToast("Séance enregistrée !");
    window.setTimeout(() => setToast(""), 2600);
  }
  function deleteWorkout(id: string) {
    if (!confirm("Supprimer cette séance ?")) return;
    persist(workouts.filter((w) => w.id !== id));
  }

  return <div className="app-shell">
    <header className="topbar">
      <div className="brand"><div className="brand-mark"><Dumbbell size={21}/></div><div><strong>OGS <span>BOOST</span></strong><small>TON ÉVOLUTION, MESURÉE.</small></div></div>
      <div className="online"><span/> SAUVEGARDE LOCALE</div>
    </header>
    <main className="main">
      <section className="hero">
        <div><p className="eyebrow">TABLEAU DE BORD PERSONNEL</p><h1>Construis ta <em>progression.</em></h1><p className="hero-copy">Chaque répétition compte. Suis tes performances et avance intelligemment.</p></div>
        <button className="primary-btn" onClick={() => setModalOpen(true)}><Plus size={18}/> Nouvelle séance</button>
      </section>

      <section className="stats-grid">
        <Stat icon={<Activity/>} label="Séances enregistrées" value={String(workouts.length)} foot="Toutes tes séances" />
        <Stat icon={<Flame/>} label="Volume cumulé" value={`${Math.round(totalVolume).toLocaleString("fr-FR")} kg`} foot="Charge × répétitions" />
        <Stat icon={<Trophy/>} label="1RM estimé" value={`${bestRM.toFixed(1)} kg`} foot="Formule d’Epley" />
        <Stat icon={<Target/>} label="Exercices suivis" value={String(new Set(workouts.map(w=>w.exerciseId)).size)} foot="Dans ta bibliothèque" />
      </section>

      <section className="content-grid">
        <div className="panel chart-panel">
          <div className="panel-head"><div><p className="eyebrow">ÉVOLUTION</p><h2>Ta progression</h2></div><div className="select-wrap"><select value={selectedId} onChange={(e)=>setSelectedId(e.target.value)}>{exercises.map(e=><option key={e.id} value={e.id}>{e.name}</option>)}</select><ChevronDown size={15}/></div></div>
          <div className="chart-summary"><div><span>Dernière charge</span><strong>{latest ? `${Math.max(...latest.sets.map(s=>s.weight))} kg` : "—"}</strong></div><div><span>Meilleure série (1RM)</span><strong>{latest ? `${Math.max(...latest.sets.map(s=>estimateOneRM(s.weight,s.reps))).toFixed(1)} kg` : "—"}</strong></div></div>
          <div className="chart-wrap">{chartData.length ? <ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><defs><linearGradient id="redFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f04452" stopOpacity={0.3}/><stop offset="95%" stopColor="#f04452" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#252a35" strokeDasharray="3 5" vertical={false}/><XAxis dataKey="date" stroke="#737b8c" tickLine={false} axisLine={false}/><YAxis stroke="#737b8c" tickLine={false} axisLine={false} width={42}/><Tooltip contentStyle={{background:"#151923",border:"1px solid #303747",borderRadius:12,color:"#fff"}}/><Area type="monotone" dataKey="charge" name="Charge (kg)" stroke="#f04452" strokeWidth={3} fill="url(#redFill)" /></AreaChart></ResponsiveContainer> : <div className="empty-chart"><TrendingUp size={28}/><span>Enregistre une séance pour voir ta courbe.</span></div>}</div>
          <p className="chart-note">Charge maximale enregistrée par séance · données stockées sur cet appareil.</p>
        </div>

        <div className="panel recommendation">
          <div className="panel-head"><div><p className="eyebrow">COACH DE PROGRESSION</p><h2>Prochaine étape</h2></div><div className="coach-icon"><Target size={20}/></div></div>
          <div className="rec-exercise">{selectedExercise.name}<span>{selectedExercise.muscle}</span></div>
          <div className="rec-box"><div className="rec-icon"><ArrowUpRight size={19}/></div><p>{suggestNext(selectedExercise, latest)}</p></div>
          <div className="target-line"><span>Fourchette cible</span><strong>{selectedExercise.minReps}–{selectedExercise.maxReps} reps</strong></div>
          <div className="target-line"><span>Incrément conseillé</span><strong>+{selectedExercise.increment} kg</strong></div>
          <p className="fine-print">Conseil indicatif : privilégie toujours une technique propre et une progression maîtrisée.</p>
        </div>
      </section>

      <section className="panel library-panel">
        <div className="panel-head"><div><p className="eyebrow">CARNET D’ENTRAÎNEMENT</p><h2>Bibliothèque d’exercices</h2></div><span className="count-pill">{exercises.length} exercices</span></div>
        <div className="exercise-grid">{exercises.map((exercise) => {
          const last = latestForExercise(workouts, exercise.id);
          const active = selectedId === exercise.id;
          return <button className={`exercise-card ${active ? "active" : ""}`} key={exercise.id} onClick={()=>setSelectedId(exercise.id)}>
            <div className="exercise-top"><span className="exercise-symbol"><Dumbbell size={17}/></span><span className="muscle-tag">{exercise.muscle}</span></div>
            <strong>{exercise.name}</strong><div className="exercise-bottom"><span>{last ? `Dernière : ${Math.max(...last.sets.map(s=>s.weight))} kg` : "Pas encore suivi"}</span><span className="arrow">↗</span></div>
          </button>;
        })}</div>
      </section>

      <section className="panel history-panel">
        <div className="panel-head"><div><p className="eyebrow">ACTIVITÉ RÉCENTE</p><h2>Dernières séances</h2></div><span className="count-pill">{workouts.length} au total</span></div>
        {recent.length ? <div className="history-list">{recent.map((w)=><div className="history-row" key={w.id}><div className="history-date"><CalendarDays size={16}/><span>{dateLabel(w.date)}</span></div><div className="history-name"><strong>{w.exerciseName}</strong><small>{w.sets.length} séries · {w.sets.map(s=>`${s.weight}×${s.reps}`).join(" / ")}</small></div><button className="icon-btn" aria-label="Supprimer la séance" onClick={()=>deleteWorkout(w.id)}><Trash2 size={16}/></button></div>)}</div> : <p className="empty-text">Aucune séance pour le moment.</p>}
      </section>
      <footer>OGS BOOST <span>·</span> Reste régulier. Les résultats suivront.</footer>
    </main>

    {modalOpen && <div className="modal-backdrop" onClick={()=>setModalOpen(false)}><div className="modal" onClick={e=>e.stopPropagation()}>
      <div className="modal-head"><div><p className="eyebrow">NOUVELLE ENTRÉE</p><h2>Enregistrer une séance</h2></div><button className="icon-btn" onClick={()=>setModalOpen(false)}><X/></button></div>
      <label className="field-label">Exercice<select value={exerciseId} onChange={e=>setExerciseId(e.target.value)}>{exercises.map(e=><option key={e.id} value={e.id}>{e.name}</option>)}</select></label>
      <div className="sets-heading"><span>Séries</span><button className="text-btn" onClick={()=>setSets([...sets,{weight:sets[sets.length-1]?.weight ?? "0",reps:"8"}])}><Plus size={15}/> Ajouter une série</button></div>
      <div className="set-table"><div className="set-header"><span>#</span><span>Charge (kg)</span><span>Répétitions</span><span/></div>{sets.map((set,i)=><div className="set-row" key={i}><span>{i+1}</span><input aria-label={`Charge série ${i+1}`} inputMode="decimal" type="number" min="0" step="0.5" value={set.weight} onChange={e=>setSets(sets.map((s,j)=>j===i?{...s,weight:e.target.value}:s))}/><input aria-label={`Répétitions série ${i+1}`} inputMode="numeric" type="number" min="1" value={set.reps} onChange={e=>setSets(sets.map((s,j)=>j===i?{...s,reps:e.target.value}:s))}/><button className="remove-set" onClick={()=>setSets(sets.filter((_,j)=>j!==i))} aria-label="Retirer la série"><X size={15}/></button></div>)}</div>
      <label className="field-label">Notes (facultatif)<textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Sensations, difficulté, remarque…"/></label>
      <button className="primary-btn full-btn" onClick={saveWorkout}>Enregistrer la séance <ArrowUpRight size={17}/></button>
    </div></div>}
    {toast && <div className="toast">{toast}</div>}
  </div>;
}

function Stat({icon,label,value,foot}:{icon:React.ReactNode;label:string;value:string;foot:string}) {
  return <div className="stat-card"><div className="stat-top"><span className="stat-icon">{icon}</span><span className="stat-foot">{foot}</span></div><p>{label}</p><strong>{value}</strong></div>;
}