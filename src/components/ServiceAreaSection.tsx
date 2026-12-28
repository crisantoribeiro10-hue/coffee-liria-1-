import { SITE_BRAND } from '../data/coffeeSiteData';

interface ServiceAreaSectionProps {
  onQuoteClick: () => void;
}

export function ServiceAreaSection({ onQuoteClick }: ServiceAreaSectionProps) {
  return (
    <>
      <section id="regiao" className="py-20 md:py-24 border-b border-[hsl(var(--line))]">
        <div className="wrap text-center max-w-2xl mx-auto">
          <p className="text-[0.85rem] text-[hsl(var(--muted))] mb-2">Área de atendimento</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-[2.9rem] font-medium leading-[1.08] tracking-tight text-[hsl(var(--espresso))]">
            {SITE_BRAND.serviceAreaTitle}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[hsl(var(--muted))]">
            {SITE_BRAND.serviceAreaDesc}
          </p>
          <button
            type="button"
            onClick={onQuoteClick}
            className="mt-7 link-u inline-flex items-center text-sm md:text-[0.95rem] font-medium text-[hsl(var(--espresso))] cursor-pointer"
          >
            Confirme a disponibilidade para a sua data
          </button>
        </div>
      </section>

      <section id="destaque-confianca" className="py-12 md:py-16 border-b border-[hsl(var(--line))] bg-[hsl(var(--paper)/0.65)]">
        <div className="wrap text-center max-w-3xl mx-auto">
          <p className="font-display text-xl md:text-2xl italic text-[hsl(var(--espresso-soft))]">
            &ldquo;A confiança de grandes eventos em Benguela, Lobito, Luanda e Huambo — pronta para o próximo encontro.&rdquo;
          </p>
        </div>
      </section>
    </>
  );
}
