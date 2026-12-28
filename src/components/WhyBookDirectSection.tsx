import { WHY_BOOK_DIRECT } from '../data/coffeeSiteData';

interface WhyBookDirectSectionProps {
  onQuoteClick: () => void;
}

export function WhyBookDirectSection({ onQuoteClick }: WhyBookDirectSectionProps) {
  return (
    <section
      id="reserva-direta"
      className="border-y border-[hsl(var(--line))] bg-[hsl(var(--paper))] py-20 md:py-24"
    >
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[hsl(var(--line))]">
          <div>
            <p className="text-[0.85rem] text-[hsl(var(--muted))] mb-2">Reserva direta</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.85rem] font-medium leading-[1.08] tracking-tight text-[hsl(var(--espresso))]">
              Por que reservar direto?
            </h2>
            <p className="mt-3 text-base text-[hsl(var(--muted))] max-w-[52ch]">
              Reserve diretamente conosco e tenha mais cuidado no seu evento, sem taxas extras de intermediação.
            </p>
          </div>

          <button
            type="button"
            onClick={onQuoteClick}
            className="min-h-[44px] px-6 py-2.5 rounded-full bg-[hsl(var(--espresso))] text-[hsl(var(--cream))] text-sm font-medium hover:bg-[hsl(var(--espresso-soft))] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            Pedir Orçamento
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-x-7 gap-y-8">
          {WHY_BOOK_DIRECT.map((benefit, idx) => (
            <div key={benefit.title} className="pt-4 border-t border-[hsl(var(--line)/0.7)]">
              <span className="text-xs text-[hsl(var(--crema))] tabular-nums font-medium">
                0{idx + 1}
              </span>
              <h3 className="mt-2 font-display text-xl font-medium leading-snug text-[hsl(var(--espresso))]">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--muted))]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
