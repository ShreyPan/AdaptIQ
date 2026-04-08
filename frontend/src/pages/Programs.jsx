import { useState } from 'react';
import { Link } from 'react-router-dom';
import Card, { CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import { SkeletonCard } from '../components/ui/Skeleton';
import { toast } from '../components/ui/Toast';
import {
  useActiveProgram,
  useProgramHistory,
  useCreateProgram,
  useRegenerateProgram,
} from '../hooks/usePrograms';
import { FITNESS_GOALS } from '../utils/constants';

export default function Programs() {
  const active = useActiveProgram();
  const history = useProgramHistory();
  const createMutation = useCreateProgram();
  const regenerateMutation = useRegenerateProgram();
  const [showCreate, setShowCreate] = useState(false);
  const [newProg, setNewProg] = useState({ name: '', goal: 'strength' });

  const handleCreate = () => {
    if (!newProg.name.trim()) {
      toast.error('Program name is required');
      return;
    }
    createMutation.mutate(
      { name: newProg.name, goal: newProg.goal, weeks: [] },
      {
        onSuccess: () => {
          toast.success('Program created!');
          setShowCreate(false);
          setNewProg({ name: '', goal: 'strength' });
        },
        onError: () => toast.error('Failed to create program'),
      }
    );
  };

  const handleRegenerate = (id) => {
    regenerateMutation.mutate(id, {
      onSuccess: () => toast.success('Program regenerated!'),
      onError: () => toast.error('Failed to regenerate'),
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between animate-slide-up">
        <div>
          <h1 className="text-2xl font-bold text-surface-50">Programs</h1>
          <p className="text-surface-50/50 text-sm mt-1">Manage your training programs</p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          New Program
        </Button>
      </div>

      {/* Active Program */}
      {active.isLoading ? (
        <SkeletonCard />
      ) : active.data ? (
        <Card hover animate className="border-brand-500/20">
          <CardHeader>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-400 mb-1 block">Active Program</span>
              <CardTitle>{active.data.name}</CardTitle>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleRegenerate(active.data.id)}
                loading={regenerateMutation.isPending}
              >
                Regenerate
              </Button>
            </div>
          </CardHeader>

          <div className="flex flex-wrap gap-3 mb-4">
            <span className="text-xs px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 font-medium capitalize">
              {active.data.goal}
            </span>
            <span className="text-xs px-3 py-1 rounded-full bg-surface-300/50 text-surface-50/60 font-medium">
              v{active.data.version}
            </span>
            <span className="text-xs px-3 py-1 rounded-full bg-surface-300/50 text-surface-50/60 font-medium">
              {active.data.weeks?.length || 0} weeks
            </span>
          </div>

          {active.data.aiGeneratedReason && (
            <p className="text-sm text-surface-50/50 italic mb-4">
              💡 {active.data.aiGeneratedReason}
            </p>
          )}

          {/* Week breakdown */}
          {active.data.weeks?.length > 0 && (
            <div className="space-y-3">
              {active.data.weeks.map((week) => (
                <details
                  key={week.weekNumber}
                  className="group bg-surface-400/30 border border-surface-200/15 rounded-lg overflow-hidden"
                >
                  <summary className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-surface-400/50 transition-colors">
                    <span className="font-medium text-sm text-surface-50">
                      Week {week.weekNumber}
                    </span>
                    <svg className="w-4 h-4 text-surface-50/40 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-4 pb-4 space-y-2">
                    {week.days?.map((day) => (
                      <div key={day.dayNumber} className="pl-4 border-l-2 border-surface-200/20">
                        <p className="text-sm font-medium text-surface-50/80">
                          Day {day.dayNumber} — <span className="text-brand-400 capitalize">{day.focus}</span>
                        </p>
                        {day.exercises?.map((ex, i) => (
                          <p key={i} className="text-xs text-surface-50/40 ml-2">
                            • {ex.name} — {ex.sets}×{ex.reps} {ex.targetWeight ? `@ ${ex.targetWeight}kg` : ''}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          )}
        </Card>
      ) : (
        <Card animate>
          <div className="text-center py-8">
            <svg className="w-12 h-12 mx-auto text-surface-50/20 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15a2.25 2.25 0 012.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
            </svg>
            <p className="text-surface-50/40">No active program</p>
            <Button className="mt-4" size="sm" onClick={() => setShowCreate(true)}>
              Create Your First Program
            </Button>
          </div>
        </Card>
      )}

      {/* History */}
      {history.data?.length > 0 && (
        <div className="animate-slide-up stagger-3">
          <h2 className="text-lg font-semibold text-surface-50 mb-4">Program History</h2>
          <div className="space-y-3">
            {history.data.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between p-4 bg-surface-400/30 border border-surface-200/15 rounded-lg hover:border-surface-200/30 transition-colors"
              >
                <div>
                  <p className="font-medium text-surface-50 text-sm">{p.name}</p>
                  <p className="text-xs text-surface-50/40 mt-0.5 capitalize">
                    {p.goal} · v{p.version} · {new Date(p.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${p.isActive
                    ? 'bg-success/15 text-success'
                    : 'bg-surface-300/40 text-surface-50/40'
                  }`}>
                  {p.isActive ? 'Active' : 'Archived'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Create Modal */}
      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create Program">
        <div className="space-y-5">
          <Input
            label="Program Name"
            placeholder="e.g. Strength Block 1"
            value={newProg.name}
            onChange={(e) => setNewProg({ ...newProg, name: e.target.value })}
          />
          <div>
            <label className="block text-sm font-medium text-surface-50/80 mb-2">Goal</label>
            <div className="grid grid-cols-2 gap-2">
              {FITNESS_GOALS.map((g) => (
                <button
                  key={g.value}
                  type="button"
                  onClick={() => setNewProg({ ...newProg, goal: g.value })}
                  className={`px-4 py-3 rounded-lg border text-sm font-medium transition-all duration-200 cursor-pointer ${newProg.goal === g.value
                      ? 'border-brand-500 bg-brand-500/10 text-brand-300'
                      : 'border-surface-200/30 text-surface-50/60 hover:border-surface-200/50'
                    }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>
          <Button
            className="w-full"
            size="lg"
            onClick={handleCreate}
            loading={createMutation.isPending}
          >
            Create Program
          </Button>
        </div>
      </Modal>
    </div>
  );
}
