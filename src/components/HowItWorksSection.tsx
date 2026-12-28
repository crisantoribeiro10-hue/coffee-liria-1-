import { ArrowUpRight } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/coffeeSiteData';

interface HowItWorksSectionProps {
  onStartClick: () => void;
}

export function HowItWorksSection({ onStartClick }: HowItWorksSectionProps) {
  return (
    <section id="como-funciona" className="py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[hsl(var(--line))]">
          <div>
            <p className="text-[0.85rem] text-[hsl(var(--muted))] mb-2">Como funciona</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[3rem] font-medium leading-[1.08] tracking-tight text-[hsl(var(--espresso))] text-balance">
              Três passos. Zero preocupação com o café.
            </h2>
            <p className="mt-3 text-base text-[hsl(var(--muted))] max-w-[54ch]">
              Você compartilha alguns detalhes. Nós coordenamos baristas, carrinho, cardápio, montagem e limpeza.
            </p>
          </div>

          <button
            type="button"
            onClick={onStartClick}
            className="link-u inline-flex items-center gap-1.5 text-sm font-medium text-[hsl(var(--espresso))] whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            Começar agora
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <ol className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <li key={step.num} className="flex flex-col">
              <span className="font-display text-4xl md:text-5xl font-normal italic text-[hsl(var(--crema))] tabular-nums leading-none">
                {step.num}
              </span>
              <h3 className="mt-5 font-display text-2xl font-medium text-[hsl(var(--espresso))]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-[hsl(var(--muted))] max-w-[36ch]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
