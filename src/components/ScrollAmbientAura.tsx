import { useEffect, useRef } from 'react';

export function ScrollAmbientAura() {
  const copperRef = useRef<HTMLDivElement | null>(null);
  const violetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let rafId = 0;

    const updateAura = () => {
      rafId = 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;

      const distFromGallery = Math.abs(progress - 0.52);
      const violetStrength = Math.max(0, 1 - distFromGallery / 0.34);
      const copperStrength = 1 - violetStrength * 0.65;

      if (copperRef.current) {
        copperRef.current.style.opacity = String(Number((0.75 * copperStrength).toFixed(3)));
        copperRef.current.style.transform = `translate3d(-50%, ${Math.round(progress * 42)}px, 0)`;
      }
      if (violetRef.current) {
        violetRef.current.style.opacity = String(Number((0.85 * violetStrength).toFixed(3)));
        violetRef.current.style.transform = `translate3d(-50%, ${Math.round((0.5 - progress) * 56)}px, 0)`;
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateAura);
      }
    };

    updateAura();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        ref={copperRef}
        className="absolute -top-24 left-1/2 h-[520px] w-[780px] rounded-full blur-3xl will-change-[opacity,transform]"
        style={{
          opacity: 0.75,
          transform: 'translate3d(-50%, 0, 0)',
          background:
            'radial-gradient(circle, rgba(245, 166, 35, 0.13) 0%, rgba(245, 166, 35, 0.035) 42%, transparent 72%)',
        }}
      />

      <div
        ref={violetRef}
        className="absolute top-[22%] left-1/2 h-[540px] w-[820px] rounded-full blur-3xl will-change-[opacity,transform]"
        style={{
          opacity: 0,
          transform: 'translate3d(-50%, 0, 0)',
          background:
            'radial-gradient(circle, rgba(167, 114, 248, 0.14) 0%, rgba(139, 92, 246, 0.04) 44%, transparent 72%)',
        }}
      />
    </div>
  );
}
