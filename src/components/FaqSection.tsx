import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/coffeeSiteData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="bg-[hsl(var(--cream-deep))] py-20 md:py-28">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <p className="text-[0.85rem] text-[hsl(var(--muted))] mb-2">Perguntas</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[3rem] font-medium leading-[1.08] tracking-tight text-[hsl(var(--espresso))]">
              Respostas honestas.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[hsl(var(--muted))]">
              Ficou alguma dúvida específica sobre o seu espaço ou cardápio? Envie uma mensagem no formulário abaixo.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[hsl(var(--line))]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="border-b border-[hsl(var(--line))]">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full py-5 md:py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <h3 className="font-display text-xl md:text-2xl font-medium text-[hsl(var(--espresso))] group-hover:text-[hsl(var(--crema))] transition-colors">
                      {item.question}
                    </h3>
                    <span className="shrink-0 text-[hsl(var(--espresso))]">
                      {isOpen ? (
                        <Minus className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <Plus className="w-5 h-5" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-6 pr-10">
                      <p className="text-[0.95rem] leading-relaxed text-[hsl(var(--espresso-soft))]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
