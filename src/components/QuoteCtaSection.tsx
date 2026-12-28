import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle } from 'lucide-react';
import {
  EVENTS_WE_SERVE,
  IMAGES,
  PACKAGES,
  SITE_BRAND,
} from '../data/coffeeSiteData';
import { ResilientImage } from './ResilientImage';

interface SavedQuote {
  id: string;
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  guests: string;
  venue: string;
  eventType: string;
  selectedPackage: string;
  notes: string;
  createdAt: string;
}

interface QuoteCtaSectionProps {
  prefillPackage: string | null;
  prefillEvent: string | null;
}

const STORAGE_KEY = 'coffee_liria_orcamentos_v1';

const ALL_PACKAGE_OPTIONS = [
  ...PACKAGES.map((p) => p.title),
  'Orçamento personalizado',
];

function readQuotes(): SavedQuote[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function QuoteCtaSection({
  prefillPackage,
  prefillEvent,
}: QuoteCtaSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guests, setGuests] = useState('100');
  const [venue, setVenue] = useState('Benguela');
  const [eventType, setEventType] = useState(EVENTS_WE_SERVE[0].title);
  const [selectedPackage, setSelectedPackage] = useState(PACKAGES[1].title);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SavedQuote | null>(null);
  const [history, setHistory] = useState<SavedQuote[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    setHistory(readQuotes());
  }, []);

  useEffect(() => {
    if (prefillPackage) {
      const match = ALL_PACKAGE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(prefillPackage.toLowerCase())
      );
      setSelectedPackage(match ?? prefillPackage);
      setSubmitted(null);
    }
  }, [prefillPackage]);

  useEffect(() => {
    if (prefillEvent) {
      setEventType(prefillEvent);
      setSubmitted(null);
    }
  }, [prefillEvent]);

  const buildWhatsAppMessage = (data?: SavedQuote) => {
    const n = data?.name || name.trim() || '(não informado)';
    const d = data?.eventDate || eventDate || '(a definir)';
    const g = data?.guests || guests.trim() || '(a definir)';
    const v = data?.venue || venue.trim() || 'Benguela';
    const eType = data?.eventType || eventType;
    const pkg = data?.selectedPackage || selectedPackage;
    const extra = data?.notes || notes.trim();
    const lines = [
      'Olá Coffee Líria! Gostaria de solicitar um orçamento:',
      `Nome: ${n}`,
      `Pacote: ${pkg}`,
      `Tipo de evento: ${eType}`,
      `Data prevista: ${d}`,
      `Convidados: ${g}`,
      `Local / Cidade: ${v}`,
    ];
    if (extra) lines.push(`Observações: ${extra}`);
    return `https://wa.me/${SITE_BRAND.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Informe o seu nome.';
    if (phone.replace(/\D/g, '').length < 8)
      next.phone = 'Informe um número de WhatsApp ou telefone válido.';
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = 'E-mail inválido.';
    if (!eventDate) next.eventDate = 'Escolha a data do evento.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const now = new Date();
    const record: SavedQuote = {
      id: `CL-${now.getFullYear()}-${String(history.length + 101).padStart(3, '0')}`,
      name: name.trim(),
      email: email.trim() || 'Não informado',
      phone: phone.trim(),
      eventDate,
      guests: guests.trim() || 'A definir',
      venue: venue.trim() || 'Benguela',
      eventType,
      selectedPackage,
      notes: notes.trim(),
      createdAt: now.toLocaleDateString('pt-BR'),
    };

    const nextHistory = [record, ...history].slice(0, 10);
    setHistory(nextHistory);
    setSubmitted(record);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory));
    } catch {
      // ignore storage errors
    }

    setName('');
    setEmail('');
    setPhone('');
    setEventDate('');
    setNotes('');
    setErrors({});
  };

  return (
    <section id="orcamento" className="py-20 md:py-28 bg-[hsl(var(--cream))]">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-[0.85rem] text-[hsl(var(--muted))] mb-2">
                Reserve de forma simples
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-[3rem] font-medium leading-[1.06] tracking-tight text-[hsl(var(--espresso))] text-balance">
                Diga a data. Nós cuidamos do café.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[hsl(var(--muted))] max-w-[44ch]">
                Preencha os detalhes ao lado para registar o pedido ou envie tudo pronto diretamente para o WhatsApp da Coffee Líria em Benguela.
              </p>

              <dl className="mt-7 divide-y divide-[hsl(var(--line))] border-y border-[hsl(var(--line))] text-sm">
                <div className="py-3.5 flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-[hsl(var(--sage-deep))] shrink-0" aria-hidden="true" />
                  <a
                    href={`https://wa.me/${SITE_BRAND.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[hsl(var(--espresso))] hover:text-[hsl(var(--crema))] transition-colors tabular-nums"
                  >
                    {SITE_BRAND.phoneDisplay} (WhatsApp)
                  </a>
                </div>
                <div className="py-3.5 flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[hsl(var(--crema))] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE_BRAND.email}`}
                    className="text-[hsl(var(--espresso))] hover:text-[hsl(var(--crema))] transition-colors"
                  >
                    {SITE_BRAND.email}
                  </a>
                </div>
                <div className="py-3.5 flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[hsl(var(--crema))] shrink-0" aria-hidden="true" />
                  <span className="text-[hsl(var(--muted))]">
                    {SITE_BRAND.city}, {SITE_BRAND.country} · Instagram {SITE_BRAND.instagramHandle}
                  </span>
                </div>
              </dl>
            </div>

            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[hsl(var(--cream-deep))]">
              <ResilientImage
                src={IMAGES.floralCup}
                alt="Chávena Coffee Líria com arte floral em creme e chocolate"
                fallbackTitle="Coffee Líria — Latte Art"
                className="w-full h-full object-cover"
              />
            </div>

            {history.length > 0 && (
              <div>
                <button
                  type="button"
                  onClick={() => setShowHistory((v) => !v)}
                  className="link-u text-sm font-medium text-[hsl(var(--espresso))] cursor-pointer tabular-nums"
                >
                  {showHistory ? 'Ocultar' : 'Ver'} pedidos guardados ({history.length})
                </button>
                {showHistory && (
                  <ul className="mt-3 divide-y divide-[hsl(var(--line))] border-y border-[hsl(var(--line))]">
                    {history.map((item) => (
                      <li key={item.id} className="py-3 text-xs text-[hsl(var(--muted))]">
                        <div className="flex justify-between gap-2 text-[hsl(var(--espresso))] font-medium tabular-nums">
                          <span>{item.id}</span>
                          <span>{item.createdAt}</span>
                        </div>
                        <p className="mt-1">
                          {item.selectedPackage} · {item.eventType} · {item.venue}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-[hsl(var(--paper))] border border-[hsl(var(--line))] p-6 md:p-10">
            {submitted ? (
              <div className="py-8">
                <CheckCircle2
                  className="w-8 h-8 text-[hsl(var(--sage-deep))] stroke-[1.75]"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-3xl font-medium text-[hsl(var(--espresso))]">
                  Pedido registado
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[hsl(var(--muted))] max-w-[46ch]">
                  Obrigado, {submitted.name}. O seu pedido para{' '}
                  <strong className="font-medium text-[hsl(var(--espresso))]">
                    {submitted.selectedPackage}
                  </strong>{' '}
                  ({submitted.eventType}) foi guardado com o código{' '}
                  <span className="font-medium text-[hsl(var(--espresso))] tabular-nums">
                    {submitted.id}
                  </span>
                  . Para confirmação imediata, pode enviar este resumo direto no WhatsApp.
                </p>
                <p className="mt-5 pt-5 border-t border-[hsl(var(--line))] text-sm text-[hsl(var(--muted))] tabular-nums">
                  Data: {submitted.eventDate} · Convidados: {submitted.guests} · Local: {submitted.venue}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppMessage(submitted)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-[hsl(var(--espresso))] text-[hsl(var(--cream))] text-sm font-medium hover:bg-[hsl(var(--espresso-soft))] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Enviar agora pelo WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="min-h-[46px] px-6 py-2.5 rounded-full border border-[hsl(var(--espresso)/0.3)] text-sm font-medium text-[hsl(var(--espresso))] hover:bg-[hsl(var(--espresso)/0.06)] transition-colors cursor-pointer"
                  >
                    Novo pedido
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="q-name" className="block text-sm font-medium text-[hsl(var(--espresso))] mb-1.5">
                      Nome completo
                    </label>
                    <input
                      id="q-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                      }}
                      placeholder="Seu nome"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[hsl(var(--cream)/0.45)] text-[hsl(var(--espresso))] border border-[hsl(var(--line))] rounded-lg placeholder:text-[hsl(var(--muted)/0.7)] focus:border-[hsl(var(--espresso))]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-700" role="alert">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="q-phone" className="block text-sm font-medium text-[hsl(var(--espresso))] mb-1.5">
                      WhatsApp / Telefone
                    </label>
                    <input
                      id="q-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                      }}
                      placeholder="927 000 000"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[hsl(var(--cream)/0.45)] text-[hsl(var(--espresso))] border border-[hsl(var(--line))] rounded-lg placeholder:text-[hsl(var(--muted)/0.7)] focus:border-[hsl(var(--espresso))] tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-700" role="alert">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="q-email" className="block text-sm font-medium text-[hsl(var(--espresso))] mb-1.5">
                      E-mail (opcional)
                    </label>
                    <input
                      id="q-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                      }}
                      placeholder="voce@email.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[hsl(var(--cream)/0.45)] text-[hsl(var(--espresso))] border border-[hsl(var(--line))] rounded-lg placeholder:text-[hsl(var(--muted)/0.7)] focus:border-[hsl(var(--espresso))]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700" role="alert">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="q-venue" className="block text-sm font-medium text-[hsl(var(--espresso))] mb-1.5">
                      Cidade / Local do evento
                    </label>
                    <input
                      id="q-venue"
                      type="text"
                      value={venue}
                      onChange={(e) => setVenue(e.target.value)}
                      placeholder="Ex.: Benguela, Lobito, Luanda..."
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[hsl(var(--cream)/0.45)] text-[hsl(var(--espresso))] border border-[hsl(var(--line))] rounded-lg placeholder:text-[hsl(var(--muted)/0.7)] focus:border-[hsl(var(--espresso))]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="q-date" className="block text-sm font-medium text-[hsl(var(--espresso))] mb-1.5">
                      Data prevista
                    </label>
                    <input
                      id="q-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => {
                        setEventDate(e.target.value);
                        if (errors.eventDate) setErrors((p) => ({ ...p, eventDate: '' }));
                      }}
                      aria-invalid={Boolean(errors.eventDate)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[hsl(var(--cream)/0.45)] text-[hsl(var(--espresso))] border border-[hsl(var(--line))] rounded-lg tabular-nums focus:border-[hsl(var(--espresso))]"
                    />
                    {errors.eventDate && (
                      <p className="mt-1 text-xs text-red-700" role="alert">{errors.eventDate}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="q-guests" className="block text-sm font-medium text-[hsl(var(--espresso))] mb-1.5">
                      Nº estimado de pessoas
                    </label>
                    <input
                      id="q-guests"
                      type="number"
                      min={10}
                      max={2000}
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      placeholder="Ex.: 100"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[hsl(var(--cream)/0.45)] text-[hsl(var(--espresso))] border border-[hsl(var(--line))] rounded-lg tabular-nums placeholder:text-[hsl(var(--muted)/0.7)] focus:border-[hsl(var(--espresso))]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="q-event" className="block text-sm font-medium text-[hsl(var(--espresso))] mb-1.5">
                      Tipo de evento
                    </label>
                    <select
                      id="q-event"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[hsl(var(--cream)/0.45)] text-[hsl(var(--espresso))] border border-[hsl(var(--line))] rounded-lg focus:border-[hsl(var(--espresso))] cursor-pointer"
                    >
                      {EVENTS_WE_SERVE.map((ev) => (
                        <option key={ev.slug} value={ev.title}>
                          {ev.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="q-package" className="block text-sm font-medium text-[hsl(var(--espresso))] mb-1.5">
                      Pacote desejado
                    </label>
                    <select
                      id="q-package"
                      value={selectedPackage}
                      onChange={(e) => setSelectedPackage(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[hsl(var(--cream)/0.45)] text-[hsl(var(--espresso))] border border-[hsl(var(--line))] rounded-lg focus:border-[hsl(var(--espresso))] cursor-pointer"
                    >
                      {ALL_PACKAGE_OPTIONS.map((pkg) => (
                        <option key={pkg} value={pkg}>
                          {pkg}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="q-notes" className="block text-sm font-medium text-[hsl(var(--espresso))] mb-1.5">
                    Detalhes ou pedidos especiais
                  </label>
                  <textarea
                    id="q-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Horário de início, preferência por café gelado, potes cremosos ou personalizações..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[hsl(var(--cream)/0.45)] text-[hsl(var(--espresso))] border border-[hsl(var(--line))] rounded-lg placeholder:text-[hsl(var(--muted)/0.7)] focus:border-[hsl(var(--espresso))] resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="min-h-[48px] px-7 py-3 rounded-full bg-[hsl(var(--espresso))] text-[hsl(var(--cream))] text-sm font-medium hover:bg-[hsl(var(--espresso-soft))] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Registar pedido
                  </button>

                  <a
                    href={buildWhatsAppMessage()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full border border-[hsl(var(--espresso)/0.3)] text-[hsl(var(--espresso))] text-sm font-medium hover:bg-[hsl(var(--espresso)/0.06)] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 text-[hsl(var(--sage-deep))]" aria-hidden="true" />
                    Enviar direto no WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
