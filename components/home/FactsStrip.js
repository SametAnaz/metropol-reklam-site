import { useEffect, useRef, useState } from 'react';

const figures = [
  { value: 24, suffix: '', label: 'Yıl tecrübe' },
  { value: 100, suffix: '+', label: 'Proje' },
  { value: 6, suffix: '', label: 'Gün açık' },
  { value: 'Kuşadası', suffix: '', label: 'Aydın Şubesi · Merkez Ankara' },
];

export default function FactsStrip() {
  const strip = useRef(null);
  const [fraction, setFraction] = useState(1);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || !window.IntersectionObserver) return;
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function tick(now) {
        const progress = Math.min(1, (now - start) / 750);
        setFraction(1 - (1 - progress) ** 3);
        if (progress < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    });
    observer.observe(strip.current);
    function stop() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setFraction(1);
    }
    motion.addEventListener('change', stop);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener('change', stop);
    };
  }, []);
  return <section ref={strip} aria-label="Metropol Reklam" className="border-y border-line-dark bg-ink-soft text-paper">
    <dl className="facts-strip work-container">{figures.map(({ value, suffix, label }) =>
      <div key={label}>
        <dt>{label}</dt>
        <dd><span className="sr-only">{value}{suffix}</span><span aria-hidden="true">
          {typeof value === 'number' ? Math.round(value * fraction) : value}{suffix}
        </span></dd>
      </div>
    )}</dl>
  </section>;
}
