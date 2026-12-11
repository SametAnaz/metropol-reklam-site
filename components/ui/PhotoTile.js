import Image from 'next/image';
import Reveal from './Reveal';

export default function PhotoTile({ src, title, sizes, caption, category, feature, className = 'aspect-[4/3]' }) {
  const photo = (
    <figure className={`photo-tile relative overflow-hidden border border-line bg-ink ${className}`}>
      <div className="photo-reveal absolute inset-0">
        <Image src={src} alt={title} fill sizes={sizes} className="object-cover" />
      </div>
      {caption && <figcaption className="photo-caption">
        {category && <span className="mb-1 block font-body text-xs font-semibold tracking-wide">{category}</span>}
        {title}
      </figcaption>}
    </figure>
  );
  return feature ? <Reveal className="feature-photo">{photo}</Reveal> : photo;
}
