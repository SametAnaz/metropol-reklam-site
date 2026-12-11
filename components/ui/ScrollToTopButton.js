import { useEffect, useState } from 'react';
import { ArrowUpIcon } from '@heroicons/react/24/outline';

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 600);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return visible && (
    <button type="button" aria-label="Sayfanın başına dön" onClick={() => window.scrollTo({ top: 0 })}
      className="grid h-[52px] w-[52px] place-items-center rounded border border-line-dark bg-ink text-white">
      <ArrowUpIcon className="h-5 w-5" />
    </button>
  );
}
