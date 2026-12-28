import { MessageCircle } from 'lucide-react';
import { IMAGES, MARQUEE_ITEMS, SITE_BRAND } from '../data/coffeeSiteData';
import { ResilientImage } from './ResilientImage';

interface SiteHeroProps {
  onQuoteClick: () => void;
}

export function SiteHero({ onQuoteClick }: SiteHeroProps) {
  const whatsappHref = `https://wa.me/${SITE_BRAND.whatsappNumber}?text=${encodeURIComponent(
    'Olá Coffee Líria! Gostaria de solicitar um orçamento para o meu evento.'
  )}`;

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="wrap pt-10 pb-14 md:pt-16 md:pb-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[0.85rem] tracking-wide text-[hsl(var(--muted))] mb-5">
              {SITE_BRAND.coverage}
            </p>

            <h1 className="font-display font-medium text-[hsl(var(--espresso))] leading-[0.98] tracking-tight text-[clamp(3.1rem,6.2vw,5.4rem)] text-balance">
              {SITE_BRAND.name}
            </h1>

            <p className="mt-5 font-display text-xl md:text-[1.65rem] leading-snug text-[hsl(var(--espresso-soft))] italic max-w-[36ch]">
              Café artesanal, baristas dedicados e presença nos maiores eventos de Angola
            </p>

            <p className="mt-5 text-base leading-relaxed text-[hsl(var(--muted))] max-w-[46ch]">
              {SITE_BRAND.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onQuoteClick}
                className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full bg-[hsl(var(--espresso))] text-[hsl(var(--cream))] text-[0.95rem] font-medium hover:bg-[hsl(var(--espresso-soft))] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Pedir Orçamento
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full border border-[hsl(var(--espresso)/0.3)] text-[hsl(var(--espresso))] text-[0.95rem] font-medium hover:bg-[hsl(var(--espresso)/0.06)] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[hsl(var(--sage-deep))]" aria-hidden="true" />
                WhatsApp {SITE_BRAND.phoneDisplay}
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-[hsl(var(--line))] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[hsl(var(--muted))]">
              <span>Pacotes para 50 e 100+ pessoas</span>
              <span aria-hidden="true">·</span>
              <span>Biscoitos inclusos</span>
              <span aria-hidden="true">·</span>
              <a href="#parcerias" className="link-u text-[hsl(var(--espresso))] font-medium">
                Ver parcerias realizadas
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <figure className="flex flex-col h-full">
              <div className="relative flex-1 min-h-[340px] sm:min-h-[430px] lg:min-h-[500px] rounded-2xl overflow-hidden bg-[hsl(var(--night))]">
                <ResilientImage
                  src={IMAGES.heroMug}
                  alt="Chávena Coffee Líria com espresso cremoso, grãos torrados e saqueta de açúcar personalizada"
                  fallbackTitle="Coffee Líria — Espresso Cremoso"
                  loading="eager"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[hsl(var(--night)/0.9)] via-[hsl(var(--night)/0.35)] to-transparent px-6 py-5">
                  <p className="font-display text-lg md:text-xl italic text-[hsl(var(--cream))]">
                    Identidade própria em cada chávena, grão e detalhe do seu evento.
                  </p>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </div>

      {/* Marquee Ribbon with real Coffee Líria menu items */}
      <div className="border-y border-[hsl(var(--line))] bg-[hsl(var(--paper))] py-4 overflow-hidden">
        <div className="marquee-track items-center text-[hsl(var(--espresso-soft))] font-display text-lg md:text-xl italic whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-12">
              <span>{item}</span>
              <span aria-hidden="true" className="text-[hsl(var(--crema))] text-sm">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
