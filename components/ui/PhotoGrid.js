import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Reveal from './Reveal';

export function CategoryFilters({ categories, value, onChange }) {
  return (
    <div role="group" aria-label="Kategori filtrele" className="filter-row mb-6 flex gap-2 overflow-x-auto p-1 md:flex-wrap">
      {categories.map(({ id, name }) => (
        <button key={id} type="button" className="filter-chip" aria-pressed={value === id} onClick={() => onChange(id)}>
          {name}
        </button>
      ))}
    </div>
  );
}

function Lightbox({ items, initialIndex, onClose }) {
  const [index, setIndex] = useState(initialIndex);
  const dialog = useRef(null);
  const touch = useRef(null);
  const item = items[index];
  const step = offset => setIndex(current => (current + offset + items.length) % items.length);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
      element.close();
    };
  }, []);

  function handleKey(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  function handleSwipe(event) {
    if (!touch.current) return;
    const { clientX, clientY } = event.changedTouches[0];
    const dx = clientX - touch.current.clientX;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(clientY - touch.current.clientY)) step(dx < 0 ? 1 : -1);
    touch.current = null;
  }

  return (
    <dialog ref={dialog} aria-labelledby="photo-title" className="photo-dialog" onKeyDown={handleKey}
      onCancel={event => { event.preventDefault(); onClose(); }}>
      <div className="flex items-center justify-between border-b border-line-dark px-4 py-2">
        <span>{index + 1} / {items.length}</span>
        <button type="button" autoFocus className="dialog-control" onClick={onClose}>Kapat ×</button>
      </div>
      <div className="relative h-[48dvh] touch-pan-y md:h-[58dvh]"
        onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
        onTouchEnd={handleSwipe} onTouchCancel={() => { touch.current = null; }}>
        <Image src={item.src} alt={item.title} fill sizes="(min-width: 960px) 928px, 96vw" className="object-contain" />
      </div>
      <div className="border-t border-line-dark p-4 md:p-6" aria-live="polite">
        <p className="eyebrow text-primary">{item.category}</p>
        <h2 id="photo-title" className="tile-title my-2">{item.title}</h2>
        {item.description && <p>{item.description}</p>}
      </div>
      {items.length > 1 && <div className="flex justify-between gap-3 px-4 pb-4">
        <button className="dialog-control" onClick={() => step(-1)}>← Önceki</button>
        <button className="dialog-control" onClick={() => step(1)}>Sonraki →</button>
      </div>}
    </dialog>
  );
}

export default function PhotoGrid({ items, portfolio = false }) {
  const [selection, setSelection] = useState(null);
  const grid = useRef(null);
  const opener = useRef(null);
  const sizes = portfolio
    ? '(min-width: 1200px) 368px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 94vw'
    : '(min-width: 1200px) 272px, (min-width: 1024px) 24vw, (min-width: 768px) 32vw, 47vw';

  function open(event, index) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener.current = event.currentTarget;
    setSelection({ items, index });
  }

  function close() {
    setSelection(null);
    requestAnimationFrame(() => {
      const target = opener.current?.isConnected ? opener.current : grid.current;
      target?.focus({ preventScroll: true });
    });
  }

  return (
    <div ref={grid} tabIndex={-1}>
      <div className={`photo-results grid gap-x-3 gap-y-6 md:gap-x-5 ${portfolio ? 'sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'}`}>
        {items.map((item, index) => (
          <Reveal key={item.id || item.src} index={index}>
            <a href={item.src} aria-haspopup="dialog" onClick={event => open(event, index)} className="photo-link block">
              <figure className="relative">
                <div className={`photo-tile relative overflow-hidden border border-line ${portfolio ? 'aspect-[4/3]' : 'aspect-square'}`}>
                  <div className="photo-reveal absolute inset-0">
                    <Image src={item.src} alt={item.title} fill sizes={sizes} className="object-cover" />
                  </div>
                </div>
                <figcaption className={portfolio ? 'photo-caption' : 'pt-2'}>
                  <span className="tile-title block">{item.title}</span>
                  <span className={`mt-1 block font-body text-sm font-medium normal-case ${portfolio ? '' : 'text-muted'}`}>{item.category}</span>
                </figcaption>
              </figure>
            </a>
          </Reveal>
        ))}
      </div>
      {selection && <Lightbox items={selection.items} initialIndex={selection.index} onClose={close} />}
    </div>
  );
}
