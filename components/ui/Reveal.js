import { useEffect, useRef } from 'react';

export default function Reveal({ children, className = '', index = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('reveal-in');
        observer.disconnect();
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={className} style={{ '--delay': `${Math.min(index, 4) * 60}ms` }}>{children}</div>;
}
