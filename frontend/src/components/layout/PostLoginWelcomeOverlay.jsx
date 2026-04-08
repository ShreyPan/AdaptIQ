import { useCallback, useEffect, useRef, useState } from 'react';
import useAuthStore from '../../store/authStore';
import Cubes from '../ui/Cubes';

export const WELCOME_SESSION_KEY = 'adaptiq:hasSeenWelcome';
const EXIT_DURATION_MS = 800;

const FEATURE_HIGHLIGHTS = [
    {
        title: 'Adaptive Programs',
        text: 'Plans adjust to your goals, schedule, and progress automatically.',
    },
    {
        title: 'Smarter Session Logging',
        text: 'Capture performance in seconds and track momentum over time.',
    },
    {
        title: 'Actionable Analysis',
        text: 'Turn training history into clear next steps with instant insights.',
    },
];

export default function PostLoginWelcomeOverlay({ onVisibilityChange }) {
    const name = useAuthStore((state) => state.user?.name);
    const [isVisible, setIsVisible] = useState(() => sessionStorage.getItem(WELCOME_SESSION_KEY) !== '1');
    const [isExiting, setIsExiting] = useState(false);
    const touchStartY = useRef(null);

    useEffect(() => {
        if (onVisibilityChange) {
            onVisibilityChange(isVisible);
        }
    }, [isVisible, onVisibilityChange]);

    useEffect(() => {
        if (!isVisible) {
            return;
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isVisible]);

    const dismiss = useCallback(() => {
        if (!isVisible || isExiting) {
            return;
        }

        setIsExiting(true);
        window.setTimeout(() => {
            sessionStorage.setItem(WELCOME_SESSION_KEY, '1');
            setIsVisible(false);
            setIsExiting(false);
        }, EXIT_DURATION_MS);
    }, [isExiting, isVisible]);

    const handleWheel = useCallback(
        (event) => {
            if (event.deltaY > 8) {
                dismiss();
            }
        },
        [dismiss]
    );

    const handleTouchStart = useCallback((event) => {
        touchStartY.current = event.touches[0]?.clientY ?? null;
    }, []);

    const handleTouchMove = useCallback(
        (event) => {
            if (touchStartY.current == null) {
                return;
            }

            const currentY = event.touches[0]?.clientY ?? touchStartY.current;
            if (touchStartY.current - currentY > 24) {
                dismiss();
                touchStartY.current = null;
            }
        },
        [dismiss]
    );

    if (!isVisible) {
        return null;
    }

    return (
        <div
            className={`fixed inset-0 z-[70] transition-all ease-[cubic-bezier(0.22,1,0.36,1)] ${isExiting ? '-translate-y-16 opacity-0' : 'translate-y-0 opacity-100'
                }`}
            style={{ transitionDuration: isExiting ? '800ms' : '500ms' }}
            onWheel={handleWheel}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            role="dialog"
            aria-modal="true"
            aria-label="Welcome to AdaptIQ"
        >
            <section className="relative h-screen w-full overflow-hidden bg-surface-700 text-white">
                <div className="absolute inset-0 flex items-center justify-center opacity-95">
                    <Cubes
                        gridSize={9}
                        maxAngle={50}
                        radius={3}
                        borderStyle="2px dashed #2dc3aa66"
                        faceColor="#0d1224"
                        rippleColor="#2dc3aa"
                        rippleSpeed={1.5}
                        autoAnimate
                        rippleOnClick={false}
                        shadow="0 0 8px rgba(45,195,170,0.18)"
                    />
                </div>

                <div className="pointer-events-none absolute inset-0 bg-radial-[circle_at_18%_8%,rgba(45,195,170,0.26),transparent_38%]" />
                <div className="pointer-events-none absolute inset-0 bg-radial-[circle_at_86%_88%,rgba(27,111,255,0.24),transparent_44%]" />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-surface-700/35 via-surface-700/58 to-surface-700/88" />

                <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col justify-between px-6 pb-8 pt-20 sm:px-10 sm:pt-24 lg:px-14">
                    <div>
                        <p className="text-xs uppercase tracking-[0.34em] text-brand-200/90">AdaptIQ Experience</p>

                        <h1 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:max-w-4xl lg:text-6xl">
                            Welcome{typeof name === 'string' && name.trim() ? `, ${name.trim()}` : ''}
                        </h1>

                        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-surface-50/70 sm:text-base">
                            Precision training, intelligently organized. AdaptIQ helps you turn every workout into measurable progress.
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                        {FEATURE_HIGHLIGHTS.map((feature) => (
                            <article
                                key={feature.title}
                                className="rounded-2xl border border-white/12 bg-surface-500/45 p-4 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300/45 hover:shadow-[0_14px_32px_rgba(45,195,170,0.2)]"
                            >
                                <h3 className="text-base font-semibold text-brand-100">{feature.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-surface-50/70">{feature.text}</p>
                            </article>
                        ))}
                    </div>

                    <div className="flex items-end justify-between gap-4 pt-5">
                        <p className="text-xs tracking-wide text-surface-50/45">Scroll down to enter the app</p>
                        <button
                            type="button"
                            onClick={dismiss}
                            className="rounded-full border border-brand-300/35 bg-brand-500/25 px-6 py-3 text-sm font-semibold tracking-wide text-brand-50 backdrop-blur-md transition-transform duration-300 hover:-translate-y-0.5 hover:bg-brand-500/35"
                        >
                            Get Started -&gt;
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
