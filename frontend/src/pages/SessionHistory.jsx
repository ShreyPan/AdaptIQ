import { Link } from 'react-router-dom';
import Card, { CardHeader, CardTitle } from '../components/ui/Card';
import { SkeletonCard } from '../components/ui/Skeleton';
import { useSessionHistory } from '../hooks/useSessions';

export default function SessionHistory() {
  const { data: sessions, isLoading } = useSessionHistory();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between animate-slide-up">
        <div>
          <h1 className="text-2xl font-bold text-surface-50">Session History</h1>
          <p className="text-surface-50/50 text-sm mt-1">
            {sessions?.length || 0} sessions logged
          </p>
        </div>
        <Link
          to="/sessions/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-500 text-white rounded-lg font-semibold text-sm hover:bg-brand-400 transition-all duration-200 shadow-lg shadow-brand-500/20 active:scale-[0.97]"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Log Session
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : !sessions?.length ? (
        <Card animate>
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto text-surface-50/15 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-surface-50/40 text-lg font-medium">No sessions yet</p>
            <p className="text-surface-50/25 text-sm mt-1">Start logging your workouts to track progress</p>
            <Link
              to="/sessions/new"
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-brand-500 text-white rounded-lg font-semibold text-sm hover:bg-brand-400 transition-all"
            >
              Log Your First Session
            </Link>
          </div>
        </Card>
      ) : (
        <div className="space-y-3">
          {[...sessions].reverse().map((session, i) => (
            <Card
              key={session.id}
              hover
              animate
              className={`stagger-${Math.min(i + 1, 8)}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-surface-50">
                      Week {session.weekNumber}, Day {session.dayNumber}
                    </h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-surface-300/50 text-surface-50/50">
                      {new Date(session.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                  </div>

                  {/* Exercise summary */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {session.exercises?.map((ex, j) => (
                      <span
                        key={j}
                        className="text-xs px-2.5 py-1 rounded-full bg-brand-500/8 text-brand-400/80 border border-brand-500/10"
                      >
                        {ex.name}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-xs text-surface-50/40">
                    <span className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                      </svg>
                      Energy {session.energyLevel}/5
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
                      </svg>
                      Feeling {session.overallFeeling}/5
                    </span>
                    <span>{session.exercises?.length || 0} exercises</span>
                  </div>

                  {session.notes && (
                    <p className="text-xs text-surface-50/30 mt-2 italic">&quot;{session.notes}&quot;</p>
                  )}
                </div>
              </div>

              {/* Expandable exercise details */}
              <details className="mt-4 group">
                <summary className="text-xs text-brand-400 cursor-pointer hover:text-brand-300 transition-colors flex items-center gap-1 font-medium">
                  <svg className="w-3.5 h-3.5 transition-transform group-open:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                  View sets
                </summary>
                <div className="mt-3 space-y-3 pl-2">
                  {session.exercises?.map((ex, j) => (
                    <div key={j}>
                      <p className="text-sm font-medium text-surface-50/80 mb-1">{ex.name}</p>
                      <div className="grid grid-cols-4 gap-1 text-xs text-surface-50/40">
                        <span className="font-medium">Set</span>
                        <span className="font-medium">Reps</span>
                        <span className="font-medium">Weight</span>
                        <span className="font-medium">RPE</span>
                        {ex.sets?.map((set) => (
                          <>
                            <span key={`${set.setNumber}-n`}>{set.setNumber}</span>
                            <span key={`${set.setNumber}-r`}>{set.reps}</span>
                            <span key={`${set.setNumber}-w`}>{set.weight}kg</span>
                            <span key={`${set.setNumber}-p`}>{set.rpe}</span>
                          </>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </details>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
