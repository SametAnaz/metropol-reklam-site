import Image from 'next/image';

export default function PhotoTile({ src, title, sizes, caption, className = 'aspect-[4/3]' }) {
  return (
    <figure className={`photo-tile relative overflow-hidden border border-line bg-ink ${className}`}>
      <div className="photo-reveal absolute inset-0">
        <Image src={src} alt={title} fill sizes={sizes} className="object-cover" />
      </div>
      {caption && <figcaption className="photo-caption">{title}</figcaption>}
    </figure>
  );
}
