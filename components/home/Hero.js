import { useEffect, useState } from 'react';
import Image from 'next/image';
import { PauseIcon, PlayIcon } from '@heroicons/react/24/outline';
import Button from '../ui/Button';
import { contact } from '../../lib/siteContent';

const slides = [
  ['/gallery/isikli-kutu-harf1.jpeg', 'Güzelçamlı · Işıklı Kutu Harf', '48% 42%'],
  ['/gallery/kurumsal4.jpeg', 'Kurumsal · Işıklı Tabela', '52% 33%'],
  ['/gallery/isikli-kutu-harf3.jpeg', 'Fourlife Luxury · Işıklı Kutu Harf', '54% 45%'],
  ['/portfolio/kutuharf.jpg', 'Işıklı Kutu Harf Tabela', '50% 34%'],
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  const PlaybackIcon = paused ? PlayIcon : PauseIcon;

  return (
    <section className="work-hero relative isolate flex items-end overflow-hidden bg-ink text-paper"
      data-running={ready && !paused}>
      <div className="hero-photos" aria-hidden="true">
        {slides.map(([src, , position], n) => (
          <div key={src} className="hero-slide" data-active={n === index}>
            <Image src={src} alt="" style={{ objectPosition: position }} sizes="100vw"
              fill priority={n === 0} className="object-cover" />
          </div>
        ))}
      </div>
      <div className="hero-shade absolute inset-0" style={{ zIndex: -1 }} />
      <div className="work-container hero-content">
        <p className="eyebrow mb-4 border-l-2 border-primary pl-3">KUŞADASI · TABELA VE REKLAM</p>
        <h1 className="hero-title lit-heading">METROPOL REKLAM</h1>
        <p className="my-5 text-xl md:text-2xl">Profesyonel tabela ve dijital baskı hizmetleri.</p>
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" arrow>Teklif Al</Button>
          <Button href="/gallery" variant="outline">Çalışmaları Gör</Button>
        </div>
        <div className="hero-meta">
          <div className="flex flex-wrap items-center gap-x-5 text-sm">
            <a className="inline-flex min-h-[44px] items-center font-semibold" href={contact.tel}>{contact.phone}</a>
            <span>{contact.hours}</span>
          </div>
          <div className="hero-controls">
            <div>
              <p className="eyebrow">{slides[index][1]}</p>
              <div aria-hidden="true" className="hero-tracks">{slides.map(([src], n) =>
                <span key={src}>{index === n && <i onAnimationEnd={() => setIndex(current => (current + 1) % slides.length)} />}</span>
              )}</div>
            </div>
            {ready && <button type="button" aria-label="Fotoğraf geçişlerini duraklat" aria-pressed={paused}
              onClick={() => setPaused(value => !value)} className="grid h-11 w-11 place-items-center rounded border border-paper/60 motion-reduce:hidden">
              <PlaybackIcon aria-hidden="true" className="h-5 w-5" />
            </button>}
          </div>
        </div>
      </div>
    </section>
  );
}
