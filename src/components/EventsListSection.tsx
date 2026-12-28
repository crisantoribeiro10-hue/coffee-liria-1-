import { ArrowUpRight } from 'lucide-react';
import { EVENTS_WE_SERVE } from '../data/coffeeSiteData';

interface EventsListSectionProps {
  onSelectEvent: (eventTitle: string) => void;
}

export function EventsListSection({ onSelectEvent }: EventsListSectionProps) {
  return (
    <section id="eventos" className="py-20 md:py-28 bg-[hsl(var(--cream))]">
      <div className="wrap">
        <div className="pb-10 border-b border-[hsl(var(--line))]">
          <p className="text-[0.85rem] text-[hsl(var(--muted))] mb-2">Eventos que atendemos</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-[3.1rem] font-medium leading-[1.06] tracking-tight text-[hsl(var(--espresso))]">
            Todo tipo de <span className="italic">encontro</span>.
          </h2>
        </div>

        <ul className="divide-y divide-[hsl(var(--line))] border-b border-[hsl(var(--line))]">
          {EVENTS_WE_SERVE.map((ev) => (
            <li key={ev.slug}>
              <button
                type="button"
                onClick={() => onSelectEvent(ev.title)}
                className="group w-full py-5 md:py-6 flex flex-col md:flex-row md:items-baseline justify-between gap-2 md:gap-8 text-left hover:bg-[hsl(var(--paper)/0.65)] px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
              >
                <div className="flex items-baseline gap-5 md:w-[38%] shrink-0">
                  <span className="font-display text-lg italic text-[hsl(var(--crema))] tabular-nums w-7 shrink-0">
                    {ev.num}
                  </span>
                  <h3 className="font-display text-2xl md:text-[1.7rem] font-medium text-[hsl(var(--espresso))] group-hover:text-[hsl(var(--crema))] transition-colors">
                    {ev.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between gap-4 md:flex-1 pl-12 md:pl-0">
                  <p className="text-sm md:text-[0.95rem] leading-relaxed text-[hsl(var(--muted))]">
                    {ev.description}
                  </p>
                  <ArrowUpRight
                    className="w-4 h-4 text-[hsl(var(--espresso)/0.45)] group-hover:text-[hsl(var(--espresso))] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
