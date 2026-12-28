import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/coffeeSiteData';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft')
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      if (e.key === 'ArrowRight')
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
    };
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = origOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section id="galeria" className="py-20 md:py-28 bg-[hsl(var(--cream))]">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[hsl(var(--line))]">
          <div>
            <p className="text-[0.85rem] text-[hsl(var(--muted))] mb-2">Galeria</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[3rem] font-medium leading-[1.08] tracking-tight text-[hsl(var(--espresso))]">
              Servido <span className="italic">sem pressa</span>.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="link-u text-sm font-medium text-[hsl(var(--espresso))] self-start md:self-auto cursor-pointer"
          >
            Ver galeria completa
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <figure key={photo.id} className="group">
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="block w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[hsl(var(--cream-deep))] cursor-pointer"
                aria-label={`Ampliar foto: ${photo.caption}`}
              >
                <ResilientImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.caption}
                  className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${photo.objectPosition ?? 'object-center'}`}
                />
              </button>
              <figcaption className="mt-2.5 text-xs text-[hsl(var(--muted))]">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 bg-[hsl(var(--night)/0.9)] flex items-center justify-center p-4 md:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-[960px] flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-[hsl(var(--cream))]">
              <span className="text-sm tabular-nums">
                {activeIndex + 1} / {GALLERY_PHOTOS.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Fechar foto"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[hsl(var(--cream)/0.12)] hover:bg-[hsl(var(--cream)/0.22)] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[hsl(var(--night))]">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackTitle={activePhoto.caption}
                className={`w-full h-full object-cover ${activePhoto.objectPosition ?? 'object-center'}`}
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
                }
                aria-label="Foto anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[hsl(var(--night)/0.65)] text-[hsl(var(--cream))] hover:bg-[hsl(var(--night)/0.9)] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_PHOTOS.length)}
                aria-label="Próxima foto"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[hsl(var(--night)/0.65)] text-[hsl(var(--cream))] hover:bg-[hsl(var(--night)/0.9)] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm text-[hsl(var(--cream)/0.85)] text-center">
              {activePhoto.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
