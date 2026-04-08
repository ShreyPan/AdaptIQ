import { Link } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import Card, { CardHeader, CardTitle } from '../components/ui/Card';
import MagicBentoCard from '../components/ui/MagicBentoCard';
import { SkeletonCard } from '../components/ui/Skeleton';
import { useActiveProgram } from '../hooks/usePrograms';
import { useSessionHistory } from '../hooks/useSessions';
import { useLatestAnalysis } from '../hooks/useAnalysis';

export default function Dashboard() {
    const user = useAuthStore((s) => s.user);
    const program = useActiveProgram();
    const sessions = useSessionHistory();
    const analysis = useLatestAnalysis();

    const recentSessions = sessions.data?.slice(-3).reverse() || [];
    const totalSessions = sessions.data?.length || 0;

    return (
        <div className="space-y-8">
            <div className="animate-slide-up">
                <h1 className="text-3xl font-bold text-surface-50 mb-1">
                    Welcome back,{' '}
                    <span className="bg-linear-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
                        {user?.name?.split(' ')[0]}
                    </span>
                </h1>
                <p className="text-surface-50/50">Here&apos;s your training overview</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <MagicBentoCard className="stagger-1" glowColor="45, 195, 170" enableMagnetism>
                    <Card hover animate>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-brand-500/15 flex items-center justify-center">
                                <svg className="w-6 h-6 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-surface-50">{totalSessions}</p>
                                <p className="text-sm text-surface-50/50">Total Sessions</p>
                            </div>
                        </div>
                    </Card>
                </MagicBentoCard>

                <MagicBentoCard className="stagger-2" glowColor="78, 210, 154" enableMagnetism>
                    <Card hover animate>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-success/15 flex items-center justify-center">
                                <svg className="w-6 h-6 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-surface-50">{program.data?.name || '—'}</p>
                                <p className="text-sm text-surface-50/50">Active Program</p>
                            </div>
                        </div>
                    </Card>
                </MagicBentoCard>

                <MagicBentoCard className="stagger-3" glowColor="99, 155, 255" enableMagnetism>
                    <Card hover animate>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-info/15 flex items-center justify-center">
                                <svg className="w-6 h-6 text-info" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-surface-50">{analysis.data ? `${analysis.data.fatigueScore}%` : '—'}</p>
                                <p className="text-sm text-surface-50/50">Fatigue Score</p>
                            </div>
                        </div>
                    </Card>
                </MagicBentoCard>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 animate-slide-up stagger-4">
                <MagicBentoCard className="group" glowColor="45, 195, 170" enableMagnetism>
                    <Link to="/sessions/new" className="flex h-full flex-col rounded-2xl bg-linear-to-br from-brand-500/14 via-brand-500/6 to-surface-500/30 p-5 backdrop-blur-sm">
                        <div>
                            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-500/20 transition-colors group-hover:bg-brand-500/30">
                                <svg className="h-6 w-6 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                </svg>
                            </div>
                            <p className="text-lg font-semibold text-surface-50">Log Workout</p>
                            <p className="mt-1 text-sm text-surface-50/55">Open the quick form and capture today&apos;s effort.</p>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-brand-200/15 pt-3 text-xs">
                            <span className="text-brand-200/85">Fast entry</span>
                            <span className="font-medium text-brand-300/90">{totalSessions} logged</span>
                        </div>
                    </Link>
                </MagicBentoCard>

                <MagicBentoCard className="group" glowColor="99, 155, 255" enableMagnetism>
                    <Link to="/analysis" className="flex h-full flex-col rounded-2xl bg-linear-to-br from-info/14 via-info/6 to-surface-500/30 p-5 backdrop-blur-sm">
                        <div>
                            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-info/20 transition-colors group-hover:bg-info/30">
                                <svg className="h-6 w-6 text-info" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75z" />
                                </svg>
                            </div>
                            <p className="text-lg font-semibold text-surface-50">View Analysis</p>
                            <p className="mt-1 text-sm text-surface-50/55">Check recovery, trends, and recommendations.</p>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-info/20 pt-3 text-xs">
                            <span className="text-info/90">Latest fatigue</span>
                            <span className="font-medium text-info">{analysis.data ? `${analysis.data.fatigueScore}%` : 'Not ready'}</span>
                        </div>
                    </Link>
                </MagicBentoCard>

                <MagicBentoCard className="group" glowColor="125, 249, 255" enableMagnetism>
                    <Link to="/programs" className="flex h-full flex-col rounded-2xl bg-linear-to-br from-cyan-500/12 via-surface-500/80 to-surface-600/85 p-5 backdrop-blur-sm" aria-label="Start from your active program">
                        <div>
                            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-300/16 transition-colors group-hover:bg-cyan-300/26">
                                <svg className="h-6 w-6 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m-7.5-7.5L19.5 12 12 19.5" />
                                </svg>
                            </div>
                            <p className="text-lg font-semibold text-surface-50">Start Planned Session</p>
                            <p className="mt-1 text-sm text-surface-50/55">Open programs and launch the right workout block.</p>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-cyan-100/15 pt-3 text-xs">
                            <span className="text-cyan-200/90">Active plan</span>
                            <span className="font-medium text-cyan-300">{program.data?.name ? 'READY' : 'SETUP'}</span>
                        </div>
                    </Link>
                </MagicBentoCard>
            </div>

            {analysis.data?.aiBriefing && (
                <MagicBentoCard className="stagger-6" glowColor="45, 195, 170" enableMagnetism>
                    <Card animate>
                        <CardHeader>
                            <CardTitle>
                                <span className="flex items-center gap-2">
                                    <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                                    </svg>
                                    AI Briefing
                                </span>
                            </CardTitle>
                        </CardHeader>
                        <p className="text-surface-50/70 leading-relaxed">{analysis.data.aiBriefing}</p>
                    </Card>
                </MagicBentoCard>
            )}

            <MagicBentoCard className="stagger-7" glowColor="135, 95, 255" enableMagnetism>
                <Card animate className="border-violet-300/20 bg-linear-to-br from-surface-500/55 to-violet-400/5">
                    <CardHeader>
                        <CardTitle>Recent Sessions</CardTitle>
                        <Link to="/sessions" className="text-sm text-brand-400 hover:text-brand-300 transition-colors">
                            View all
                        </Link>
                    </CardHeader>

                    {sessions.isLoading ? (
                        <div className="space-y-3">
                            <SkeletonCard />
                        </div>
                    ) : recentSessions.length === 0 ? (
                        <div className="text-center py-8">
                            <p className="text-surface-50/40 text-sm">No sessions logged yet</p>
                            <Link to="/sessions/new" className="text-brand-400 text-sm font-medium hover:text-brand-300 mt-2 inline-block">
                                Log your first workout →
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {recentSessions.map((s) => (
                                <div key={s.id} className="flex items-center justify-between p-4 rounded-lg bg-surface-400/30 border border-surface-200/15 hover:border-surface-200/30 transition-colors">
                                    <div>
                                        <p className="font-medium text-surface-50 text-sm">
                                            Week {s.weekNumber}, Day {s.dayNumber}
                                        </p>
                                        <p className="text-xs text-surface-50/40 mt-0.5">
                                            {s.exercises?.length || 0} exercises · {new Date(s.date).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs px-2 py-1 rounded-full bg-brand-500/10 text-brand-400 font-medium">
                                            Energy {s.energyLevel}/5
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>
            </MagicBentoCard>
        </div>
    );
}
