import { useState } from 'react';
import Card, { CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { SkeletonCard } from '../components/ui/Skeleton';
import { toast } from '../components/ui/Toast';
import {
  useLatestAnalysis,
  useStrengthTrends,
  useTriggerAnalysis,
} from '../hooks/useAnalysis';
import { useSessionHistory } from '../hooks/useSessions';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';

export default function Analysis() {
  const latest = useLatestAnalysis();
  const sessions = useSessionHistory();
  const triggerMutation = useTriggerAnalysis();
  const [selectedExercise, setSelectedExercise] = useState('');
  const trends = useStrengthTrends(selectedExercise);

  // Collect unique exercise names from sessions
  const exerciseNames = [
    ...new Set(
      sessions.data?.flatMap((s) => s.exercises?.map((e) => e.name) || []) || []
    ),
  ];

  // When exercise names load and none selected, pick first
  if (exerciseNames.length > 0 && !selectedExercise) {
    setSelectedExercise(exerciseNames[0]);
  }

  const handleTrigger = () => {
    triggerMutation.mutate(undefined, {
      onSuccess: () => toast.success('Analysis generated!'),
      onError: (err) => toast.error(err.response?.data || 'Failed to run analysis'),
    });
  };

  const fatigueColor =
    (latest.data?.fatigueScore ?? 0) > 70
      ? 'text-danger'
      : (latest.data?.fatigueScore ?? 0) > 40
        ? 'text-warning'
        : 'text-success';

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between animate-slide-up">
        <div>
          <h1 className="text-2xl font-bold text-surface-50">Analysis</h1>
          <p className="text-surface-50/50 text-sm mt-1">Performance insights & trends</p>
        </div>
        <Button
          onClick={handleTrigger}
          loading={triggerMutation.isPending}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182M2.985 19.644l3.181-3.182" />
          </svg>
          Run Analysis
        </Button>
      </div>

      {latest.isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : !latest.data ? (
        <Card animate>
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto text-surface-50/15 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75z" />
            </svg>
            <p className="text-surface-50/40 text-lg font-medium">No analysis yet</p>
            <p className="text-surface-50/25 text-sm mt-1">Log some sessions, then run an analysis</p>
            <Button className="mt-4" onClick={handleTrigger} loading={triggerMutation.isPending}>
              Run First Analysis
            </Button>
          </div>
        </Card>
      ) : (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Fatigue Score */}
            <Card hover animate className="stagger-1">
              <div className="text-center">
                <p className="text-xs text-surface-50/40 uppercase tracking-wider font-medium mb-2">
                  Fatigue Score
                </p>
                <div className="relative inline-flex items-center justify-center mb-3">
                  <svg className="w-24 h-24 -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className="text-surface-300/30"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeDasharray={`${latest.data.fatigueScore}, 100`}
                      className={fatigueColor}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className={`absolute text-2xl font-bold ${fatigueColor}`}>
                    {latest.data.fatigueScore}
                  </span>
                </div>
                <p className="text-sm text-surface-50/40">
                  {latest.data.fatigueScore > 70
                    ? 'High — consider deloading'
                    : latest.data.fatigueScore > 40
                      ? 'Moderate — monitor recovery'
                      : 'Low — ready to push'}
                </p>
              </div>
            </Card>

            {/* Week */}
            <Card hover animate className="stagger-2">
              <div className="text-center">
                <p className="text-xs text-surface-50/40 uppercase tracking-wider font-medium mb-2">
                  Analysis Week
                </p>
                <p className="text-4xl font-bold text-surface-50 mb-2">{latest.data.weekNumber}</p>
                <p className="text-sm text-surface-50/40">
                  {new Date(latest.data.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </Card>

            {/* Plateaus */}
            <Card hover animate className="stagger-3">
              <div className="text-center">
                <p className="text-xs text-surface-50/40 uppercase tracking-wider font-medium mb-2">
                  Plateaus Detected
                </p>
                <p className="text-4xl font-bold text-surface-50 mb-2">
                  {latest.data.plateausDetected?.length || 0}
                </p>
                {latest.data.plateausDetected?.length > 0 ? (
                  <div className="flex flex-wrap gap-1 justify-center">
                    {latest.data.plateausDetected.map((p, i) => (
                      <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-warning/15 text-warning">
                        {p}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-success">No plateaus — keep pushing!</p>
                )}
              </div>
            </Card>
          </div>

          {/* AI Briefing */}
          <Card animate className="stagger-4">
            <CardHeader>
              <CardTitle>
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                  </svg>
                  Weekly AI Briefing
                </span>
              </CardTitle>
            </CardHeader>
            <p className="text-surface-50/70 leading-relaxed">{latest.data.aiBriefing}</p>

            {latest.data.programAdjustments?.length > 0 && (
              <div className="mt-4 pt-4 border-t border-surface-200/15">
                <p className="text-sm font-medium text-surface-50/60 mb-2">Adjustments</p>
                <ul className="space-y-1">
                  {latest.data.programAdjustments.map((adj, i) => (
                    <li key={i} className="text-sm text-surface-50/50 flex items-start gap-2">
                      <svg className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {adj}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>

          {/* Strength Trends Chart */}
          {exerciseNames.length > 0 && (
            <Card animate className="stagger-5">
              <CardHeader>
                <CardTitle>Strength Trends</CardTitle>
                <select
                  value={selectedExercise}
                  onChange={(e) => setSelectedExercise(e.target.value)}
                  className="px-3 py-1.5 bg-surface-400/50 border border-surface-200/30 rounded-lg text-sm text-surface-50 focus:outline-none focus:border-brand-500 cursor-pointer"
                >
                  {exerciseNames.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </CardHeader>

              {trends.isLoading ? (
                <div className="h-64 flex items-center justify-center">
                  <div className="animate-spin w-6 h-6 border-2 border-brand-500 border-t-transparent rounded-full" />
                </div>
              ) : trends.data?.length > 0 ? (
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trends.data.map((d) => ({
                      date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                      e1RM: Math.round(d.estimated1RM * 10) / 10,
                    }))}>
                      <defs>
                        <linearGradient id="e1rmGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="oklch(0.62 0.17 175)" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="oklch(0.62 0.17 175)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.005 260 / 0.5)" />
                      <XAxis dataKey="date" tick={{ fill: 'oklch(0.985 0 0 / 0.4)', fontSize: 12 }} />
                      <YAxis tick={{ fill: 'oklch(0.985 0 0 / 0.4)', fontSize: 12 }} />
                      <Tooltip
                        contentStyle={{
                          background: 'oklch(0.19 0.005 260)',
                          border: '1px solid oklch(0.25 0.005 260 / 0.5)',
                          borderRadius: '8px',
                          color: 'oklch(0.985 0 0)',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="e1RM"
                        stroke="oklch(0.62 0.17 175)"
                        strokeWidth={2}
                        fill="url(#e1rmGrad)"
                        name="Est. 1RM (kg)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <p className="text-center text-surface-50/30 py-12 text-sm">
                  No data for this exercise yet
                </p>
              )}
            </Card>
          )}
        </>
      )}
    </div>
  );
}
