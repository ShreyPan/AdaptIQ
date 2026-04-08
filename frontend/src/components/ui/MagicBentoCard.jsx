import { useRef, useState } from 'react';

export default function MagicBentoCard({
    children,
    className = '',
    enableSpotlight = true,
    enableBorderGlow = true,
    enableMagnetism = true,
    clickEffect = true,
    spotlightRadius = 400,
    glowColor = '0, 255, 200',
}) {
    const cardRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);

        if (enableMagnetism) {
            const dx = (x - rect.width / 2) / rect.width;
            const dy = (y - rect.height / 2) / rect.height;
            card.style.transform = `translate(${dx * 8}px, ${dy * 8 - 4}px)`;
        }
    };

    const handleMouseEnter = () => {
        setIsHovered(true);
    };

    const handleMouseLeave = () => {
        const card = cardRef.current;
        if (!card) return;

        setIsHovered(false);
        card.style.transform = 'translate(0, 0)';
    };

    const handleClick = () => {
        if (!clickEffect) return;
        const card = cardRef.current;
        if (!card) return;

        card.animate(
            [
                { boxShadow: `0 0 0 rgba(${glowColor}, 0)` },
                { boxShadow: `0 0 34px rgba(${glowColor}, 0.55)` },
                { boxShadow: `0 0 12px rgba(${glowColor}, 0.22)` },
            ],
            { duration: 360, easing: 'ease-out' }
        );
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
            className={`relative overflow-hidden rounded-2xl transition-all duration-300 ease-out will-change-transform ${className}`}
            style={{
                border: enableBorderGlow ? `1px solid rgba(${glowColor}, 0.26)` : '1px solid transparent',
                boxShadow: isHovered
                    ? `0 12px 28px rgba(${glowColor}, 0.16), inset 0 0 0 1px rgba(${glowColor}, 0.18)`
                    : `0 6px 16px rgba(${glowColor}, 0.08), inset 0 0 0 1px rgba(${glowColor}, 0.12)`,
            }}
        >
            {enableSpotlight && (
                <div
                    className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-200"
                    style={{
                        opacity: isHovered ? 1 : 0.35,
                        background: `radial-gradient(circle ${spotlightRadius}px at var(--mx, 50%) var(--my, 50%), rgba(${glowColor}, 0.16), rgba(${glowColor}, 0.05) 34%, transparent 76%)`,
                    }}
                />
            )}
            {enableSpotlight && (
                <div
                    className="pointer-events-none absolute inset-0 z-[1] rounded-2xl transition-opacity duration-200"
                    style={{
                        opacity: isHovered ? 1 : 0.28,
                        padding: '1px',
                        background: `radial-gradient(circle ${Math.round(spotlightRadius * 0.82)}px at var(--mx, 50%) var(--my, 50%), rgba(${glowColor}, 0.7), rgba(${glowColor}, 0.22) 28%, transparent 72%)`,
                        WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
                        WebkitMaskComposite: 'xor',
                        maskComposite: 'exclude',
                    }}
                />
            )}
            <div className="relative z-10">{children}</div>
        </div>
    );
}
