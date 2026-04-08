import { useEffect, useRef, useState } from 'react';

export default function CursorGlow() {
  const glowRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only enable on desktop with no reduced-motion preference
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isMobile = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (mq.matches || isMobile) return;

    const handleMove = (e) => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
        if (!visible) setVisible(true);
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [visible]);

  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed top-0 left-0 z-[1] w-[400px] h-[400px] rounded-full transition-opacity duration-500"
      style={{
        background: 'radial-gradient(circle, oklch(0.62 0.17 175 / 0.06) 0%, transparent 70%)',
        opacity: visible ? 1 : 0,
      }}
    />
  );
}
