import Image from 'next/image';
import { PauseIcon, PlayIcon } from '@heroicons/react/24/outline';
import Button from '../ui/Button';
import { contact } from '../../lib/siteContent';

const photos = [
  ['/portfolio/kutuharf.jpg', '48% 24%'],
  ['/portfolio/neon_tabela.jpg', '37% 44%'],
  ['/gallery/isikli-kutu-harf3.jpeg', '46% 36%'],
];

export default function Hero() {
  return (
    <section className="work-hero relative isolate flex items-end overflow-hidden border-b border-line-dark bg-ink text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {photos.map(([src, position], index) => <Image key={src} src={src} alt="" style={{ objectPosition: position }} sizes="100vw" fill priority={index === 0}
          className={`hero-slide hero-slide-${index} object-cover`} />)}
        <div className="hero-shade absolute inset-0" />
      </div>
      <div className="work-container py-10 md:py-16">
        <p className="eyebrow mb-4 border-l-2 border-primary pl-3">KUŞADASI · TABELA VE REKLAM</p>
        <h1 className="hero-title lit-heading">METROPOL REKLAM</h1>
        <p className="my-5 text-xl md:text-2xl">Profesyonel tabela ve dijital baskı hizmetleri.</p>
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" arrow>Teklif Al</Button>
          <Button href="/gallery" variant="outline">Çalışmaları Gör</Button>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 border-t border-white/40 pt-2 text-sm">
          <a className="inline-flex min-h-[44px] items-center font-semibold" href={contact.tel}>{contact.phone}</a>
          <span>{contact.hours}</span>
          <label className="hero-playback ml-auto inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded border border-white/50 motion-reduce:hidden">
            <input type="checkbox" className="sr-only" aria-label="Fotoğraf geçişlerini duraklat" />
            <PauseIcon aria-hidden="true" className="pause-icon h-5 w-5" />
            <PlayIcon aria-hidden="true" className="play-icon hidden h-5 w-5" />
          </label>
        </div>
      </div>
    </section>
  );
}
