import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  PARTNER_BRANDS,
  PAST_PARTNERSHIPS,
} from '../data/coffeeSiteData';
import { ResilientImage } from './ResilientImage';

interface PartnershipsSectionProps {
  onQuoteEvent: (packageTitle: string) => void;
}

export function PartnershipsSection({ onQuoteEvent }: PartnershipsSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft')
        setActiveIndex((p) =>
          p === null ? null : (p - 1 + PAST_PARTNERSHIPS.length) % PAST_PARTNERSHIPS.length
        );
      if (e.key === 'ArrowRight')
        setActiveIndex((p) =>
          p === null ? null : (p + 1) % PAST_PARTNERSHIPS.length
        );
    };
    const orig = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = orig;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? PAST_PARTNERSHIPS[activeIndex] : null;

  return (
    <section
      id="parcerias"
      className="night relative overflow-hidden py-24 md:py-32"
    >
      <div className="wrap">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[hsl(var(--cream)/0.14)]">
          <div className="max-w-2xl">
            <p className="text-[0.85rem] text-[hsl(var(--gold-soft))] mb-3">
              Credibilidade &amp; Parcerias Realizadas
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[3.2rem] font-medium leading-[1.06] tracking-tight text-[hsl(var(--cream))] text-balance">
              Presente nos maiores palcos e eventos de Angola.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[hsl(var(--cream)/0.78)] max-w-[56ch]">
              De grandes concertos em Benguela a exposições e edições especiais em Luanda, Lobito e Huambo, marcas e produtoras confiam na Coffee Líria para elevar a experiência do público.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onQuoteEvent('Eventos & Festivais')}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full border border-[hsl(var(--gold-soft)/0.45)] text-[hsl(var(--cream))] text-sm font-medium hover:bg-[hsl(var(--gold-soft))] hover:text-[hsl(var(--espresso))] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            Ser parceiro num evento
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {PAST_PARTNERSHIPS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="jazz-tile group text-left rounded-2xl overflow-hidden border border-[hsl(var(--cream)/0.14)] hover:border-[hsl(var(--gold-soft)/0.7)] transition-colors flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-black">
                <ResilientImage
                  src={item.image}
                  alt={item.alt}
                  fallbackTitle={item.eventTitle}
                  className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] text-[hsl(var(--gold-soft))] tabular-nums">
                    {item.role} · {item.city}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg leading-snug font-medium text-[hsl(var(--cream))]">
                    {item.eventTitle}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs text-[hsl(var(--cream)/0.68)] leading-relaxed">
                  {item.date}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[hsl(var(--cream)/0.14)]">
          <p className="text-xs text-[hsl(var(--cream)/0.62)] mb-3">
            Marcas e produções presentes nos mesmos palcos e parcerias
          </p>
          <p className="font-display text-lg md:text-xl leading-relaxed text-[hsl(var(--cream)/0.88)]">
            {PARTNER_BRANDS.join(' · ')}
          </p>
        </div>
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.eventTitle}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-[600px] w-full flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-[hsl(var(--cream))]">
              <p className="text-sm tabular-nums">
                {activeIndex + 1} / {PAST_PARTNERSHIPS.length} · {activeItem.city}
              </p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Fechar cartaz"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-black flex items-center justify-center max-h-[75vh]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.alt}
                fallbackTitle={activeItem.eventTitle}
                className="w-full h-full max-h-[75vh] object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + PAST_PARTNERSHIPS.length) % PAST_PARTNERSHIPS.length
                  )
                }
                aria-label="Cartaz anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/70 text-white hover:bg-black transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % PAST_PARTNERSHIPS.length)
                }
                aria-label="Próximo cartaz"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/70 text-white hover:bg-black transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="text-center text-[hsl(var(--cream))]">
              <p className="font-display text-xl">{activeItem.eventTitle}</p>
              <p className="text-xs text-[hsl(var(--cream)/0.7)] mt-1">
                {activeItem.highlights}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
