import { useRef, useState } from 'react';

/**
 * 21st.dev-inspired 3D perspective tilt + cursor spotlight card.
 * Preserves the borderless glass-panel look while adding subtle spatial depth.
 */
export default function Tilt3DCard({
  children,
  className = '',
  intensity = 7,
  spotlightColor = 'rgba(255, 107, 91, 0.16)',
}) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('perspective(1100px) rotateX(0deg) rotateY(0deg)');
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * intensity * 2;
    const rotateX = (0.5 - py) * intensity * 2;

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`
    );
    setGlow({ x, y, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)');
    setGlow((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transformStyle: 'preserve-3d',
        transition:
          glow.opacity === 1
            ? 'transform 120ms ease-out, background-color 240ms ease, box-shadow 240ms ease'
            : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), background-color 240ms ease, box-shadow 240ms ease',
      }}
      className={`glass-panel relative overflow-hidden ${className}`}
    >
      {/* Dynamic Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glow.opacity,
          background: `radial-gradient(380px circle at ${glow.x}px ${glow.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
