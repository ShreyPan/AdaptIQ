import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card, { CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { toast } from '../components/ui/Toast';
import { useCreateSession } from '../hooks/useSessions';
import { useActiveProgram } from '../hooks/usePrograms';
import { useExercises } from '../hooks/useExercises';
import { RPE_SCALE } from '../utils/constants';

export default function LogSession() {
  const navigate = useNavigate();
  const createSession = useCreateSession();
  const program = useActiveProgram();
  const exerciseCatalog = useExercises();

  const [form, setForm] = useState({
    programId: '',
    weekNumber: 1,
    dayNumber: 1,
    energyLevel: 4,
    overallFeeling: 4,
    notes: '',
    exercises: [
      {
        name: '',
        sets: [{ setNumber: 1, reps: 8, weight: 0, rpe: 7, completed: true }],
      },
    ],
  });

  useEffect(() => {
    if (!program.data?.id) {
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm((current) => {
      if (current.programId) {
        return current;
      }

      return { ...current, programId: program.data.id };
    });
  }, [program.data?.id]);

  const addExercise = () => {
    setForm({
      ...form,
      exercises: [
        ...form.exercises,
        {
          name: '',
          sets: [{ setNumber: 1, reps: 8, weight: 0, rpe: 7, completed: true }],
        },
      ],
    });
  };

  const removeExercise = (ei) => {
    setForm({
      ...form,
      exercises: form.exercises.filter((_, i) => i !== ei),
    });
  };

  const updateExercise = (ei, field, value) => {
    const updated = [...form.exercises];
    updated[ei] = { ...updated[ei], [field]: value };
    setForm({ ...form, exercises: updated });
  };

  const addSet = (ei) => {
    const updated = [...form.exercises];
    const lastSet = updated[ei].sets[updated[ei].sets.length - 1];
    updated[ei].sets.push({
      setNumber: updated[ei].sets.length + 1,
      reps: lastSet?.reps || 8,
      weight: lastSet?.weight || 0,
      rpe: lastSet?.rpe || 7,
      completed: true,
    });
    setForm({ ...form, exercises: updated });
  };

  const removeSet = (ei, si) => {
    const updated = [...form.exercises];
    updated[ei].sets = updated[ei].sets
      .filter((_, i) => i !== si)
      .map((s, i) => ({ ...s, setNumber: i + 1 }));
    setForm({ ...form, exercises: updated });
  };

  const updateSet = (ei, si, field, value) => {
    const updated = [...form.exercises];
    updated[ei].sets[si] = { ...updated[ei].sets[si], [field]: value };
    setForm({ ...form, exercises: updated });
  };

  const handleSubmit = () => {
    if (form.exercises.some((ex) => !ex.name.trim())) {
      toast.error('All exercises must have a name');
      return;
    }

    const payload = {
      programId: form.programId || null,
      weekNumber: parseInt(form.weekNumber),
      dayNumber: parseInt(form.dayNumber),
      energyLevel: form.energyLevel,
      overallFeeling: form.overallFeeling,
      notes: form.notes,
      exercises: form.exercises.map((ex) => ({
        name: ex.name,
        sets: ex.sets.map((s) => ({
          setNumber: s.setNumber,
          reps: parseInt(s.reps) || 0,
          weight: parseFloat(s.weight) || 0,
          rpe: parseInt(s.rpe) || 7,
          completed: s.completed,
        })),
      })),
    };

    createSession.mutate(payload, {
      onSuccess: () => {
        toast.success('Session logged!');
        navigate('/sessions');
      },
      onError: () => toast.error('Failed to log session'),
    });
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto rounded-2xl border border-surface-50/10 bg-linear-to-b from-surface-500/35 to-surface-600/70 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.28)] sm:p-6">
      <div className="animate-slide-up">
        <h1 className="text-2xl font-bold text-surface-50">Log Workout</h1>
        <p className="text-surface-50/50 text-sm mt-1">Record your training session</p>
      </div>

      {/* Session Info */}
      <Card animate className="border-surface-50/14 bg-surface-400/55 shadow-[0_10px_26px_rgba(0,0,0,0.24)]">
        <CardHeader>
          <CardTitle>Session Info</CardTitle>
        </CardHeader>
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Week"
            type="number"
            min="1"
            value={form.weekNumber}
            onChange={(e) => setForm({ ...form, weekNumber: e.target.value })}
          />
          <Input
            label="Day"
            type="number"
            min="1"
            value={form.dayNumber}
            onChange={(e) => setForm({ ...form, dayNumber: e.target.value })}
          />
        </div>

        {/* Energy & Feeling */}
        <div className="grid grid-cols-2 gap-6 mt-5">
          <div>
            <label className="block text-sm font-medium text-surface-50/80 mb-2">
              Energy Level
            </label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setForm({ ...form, energyLevel: n })}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${form.energyLevel >= n
                    ? 'bg-brand-500/28 text-brand-300 border border-brand-400/45'
                    : 'bg-surface-500/55 text-surface-50/45 border border-surface-100/10 hover:border-surface-100/20'
                    }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-50/80 mb-2">
              Overall Feeling
            </label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setForm({ ...form, overallFeeling: n })}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${form.overallFeeling >= n
                    ? 'bg-success/28 text-success border border-success/40'
                    : 'bg-surface-500/55 text-surface-50/45 border border-surface-100/10 hover:border-surface-100/20'
                    }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5">
          <Input
            label="Notes (optional)"
            placeholder="How did the session feel?"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
        </div>
      </Card>

      {/* Exercises */}
      {form.exercises.map((exercise, ei) => (
        <Card key={ei} animate className={`stagger-${ei + 1} border-surface-50/14 bg-surface-400/55 shadow-[0_10px_26px_rgba(0,0,0,0.24)]`}>
          <CardHeader>
            <CardTitle>Exercise {ei + 1}</CardTitle>
            {form.exercises.length > 1 && (
              <Button variant="ghost" size="sm" onClick={() => removeExercise(ei)}>
                <svg className="w-4 h-4 text-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </Button>
            )}
          </CardHeader>

          {/* Exercise name with suggestions */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-surface-50/80 mb-1.5">Exercise Name</label>
            <input
              type="text"
              list={`exercises-${ei}`}
              placeholder="e.g. Barbell Bench Press"
              value={exercise.name}
              onChange={(e) => updateExercise(ei, 'name', e.target.value)}
              className="w-full px-4 py-2.5 bg-surface-500/60 border border-surface-100/14 rounded-lg text-surface-50 placeholder:text-surface-50/30 transition-all duration-200 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-500/40"
            />
            <datalist id={`exercises-${ei}`}>
              {exerciseCatalog.data?.map((ex) => (
                <option key={ex.id} value={ex.name} />
              ))}
            </datalist>
          </div>

          {/* Sets */}
          <div className="space-y-2">
            <div className="grid grid-cols-[2rem_1fr_1fr_1fr_2rem] gap-2 text-xs font-medium text-surface-50/40 px-1">
              <span>Set</span>
              <span>Reps</span>
              <span>Weight (kg)</span>
              <span>RPE</span>
              <span></span>
            </div>
            {exercise.sets.map((set, si) => (
              <div
                key={si}
                className="grid grid-cols-[2rem_1fr_1fr_1fr_2rem] gap-2 items-center"
              >
                <span className="text-sm font-medium text-surface-50/40 text-center">
                  {set.setNumber}
                </span>
                <input
                  type="number"
                  min="0"
                  value={set.reps}
                  onChange={(e) => updateSet(ei, si, 'reps', e.target.value)}
                  className="px-3 py-2 bg-surface-500/60 border border-surface-100/14 rounded-lg text-surface-50 text-sm focus:outline-none focus:border-brand-400 transition-colors"
                />
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={set.weight}
                  onChange={(e) => updateSet(ei, si, 'weight', e.target.value)}
                  className="px-3 py-2 bg-surface-500/60 border border-surface-100/14 rounded-lg text-surface-50 text-sm focus:outline-none focus:border-brand-400 transition-colors"
                />
                <select
                  value={set.rpe}
                  onChange={(e) => updateSet(ei, si, 'rpe', parseInt(e.target.value))}
                  className="px-3 py-2 bg-surface-500/60 border border-surface-100/14 rounded-lg text-surface-50 text-sm focus:outline-none focus:border-brand-400 transition-colors cursor-pointer"
                >
                  {RPE_SCALE.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.value}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => removeSet(ei, si)}
                  className="p-1 text-surface-50/20 hover:text-danger transition-colors cursor-pointer"
                  disabled={exercise.sets.length <= 1}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
                  </svg>
                </button>
              </div>
            ))}
            <Button variant="ghost" size="sm" onClick={() => addSet(ei)} className="mt-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Add Set
            </Button>
          </div>
        </Card>
      ))}

      {/* Actions */}
      <div className="flex gap-3 animate-slide-up stagger-5">
        <Button variant="outline" onClick={addExercise} className="flex-1">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add Exercise
        </Button>
        <Button
          onClick={handleSubmit}
          className="flex-1"
          size="lg"
          loading={createSession.isPending}
        >
          Save Session
        </Button>
      </div>
    </div>
  );
}
