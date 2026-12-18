import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { COMPANY_INFO, PRODUCT_LINES } from '../data/panouriData';
import { useReveal } from '../hooks/useReveal';
import { LiveScheduleStatus, WEEKLY_SCHEDULE } from '../utils/schedule';

interface ContactSectionProps {
  selectedProductId: string;
  onSelectProductId: (id: string) => void;
  selectedModelCode: string;
  onSelectModelCode: (code: string) => void;
  selectedFinishName: string;
  onSelectFinishName: (name: string) => void;
  mapsAllowed: boolean;
  onAllowMaps: () => void;
  onOpenPrivacy: () => void;
  scheduleStatus: LiveScheduleStatus;
}

export default function ContactSection({
  selectedProductId,
  onSelectProductId,
  selectedModelCode,
  onSelectModelCode,
  selectedFinishName,
  onSelectFinishName,
  mapsAllowed,
  onAllowMaps,
  onOpenPrivacy,
  scheduleStatus,
}: ContactSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  const [name, setName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [notes, setNotes] = useState('');
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [demoSubmitted, setDemoSubmitted] = useState<{
    name: string;
    summary: string;
  } | null>(null);

  useEffect(() => {
    setDemoSubmitted(null);
  }, [selectedProductId, selectedModelCode, selectedFinishName]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || name.trim().length < 2) {
      setError('Te rugăm să completezi numele tău.');
      return;
    }
    if (!phoneOrEmail.trim() || phoneOrEmail.trim().length < 6) {
      setError('Te rugăm să introduci un număr de telefon sau email valid.');
      return;
    }
    if (!gdprAccepted) {
      setError('Bifează acordul GDPR pentru prelucrarea datelor de contact.');
      return;
    }

    const parts = [
      selectedProductId || 'Ofertă personalizată panou CNC',
      selectedModelCode || null,
      selectedFinishName || null,
    ].filter(Boolean);

    setDemoSubmitted({
      name: name.trim(),
      summary: parts.join(' · '),
    });
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="bg-plaster py-16 text-ink-main sm:py-20 lg:py-24"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="max-w-2xl border-b border-border-timber pb-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
            Contact, Program Showroom &amp; Ofertă CNC
          </h2>
          <p className="mt-2.5 text-base text-ink-muted">
            Trimite modelul preferat și dimensiunile aproximative (L × H cm), iar echipa Woodwork
            Decor îți răspunde cu estimarea și termenul de execuție.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Schedule, Phones, Email, GDPR Maps */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-border-timber bg-sheet p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-timber pb-4">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-5 w-5 text-walnut" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-ink-main">
                    Program Showroom Valea Lupului
                  </h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    scheduleStatus.isOpen
                      ? 'bg-emerald-50 text-open-green'
                      : 'bg-walnut-soft text-walnut-deep'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      scheduleStatus.isOpen ? 'bg-open-green' : 'bg-walnut'
                    }`}
                    aria-hidden="true"
                  />
                  {scheduleStatus.statusLabel}
                </span>
              </div>

              <dl className="mt-4 divide-y divide-border-timber text-sm">
                {WEEKLY_SCHEDULE.map((row, idx) => {
                  const isToday = idx === scheduleStatus.todayIndex;
                  return (
                    <div
                      key={row.day}
                      className={`flex items-center justify-between py-2.5 ${
                        isToday ? 'font-semibold text-ink-main' : 'text-ink-muted'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{row.day}</span>
                        {isToday ? (
                          <span className="rounded bg-walnut-soft px-2 py-0.5 text-xs font-semibold text-walnut-deep">
                            Astăzi
                          </span>
                        ) : null}
                      </dt>
                      <dd className="tabular-data">{row.hours}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <div className="rounded-2xl border border-border-timber bg-sheet p-5 sm:p-6">
              <h3 className="font-display text-lg font-bold text-ink-main">
                Date directe de contact
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink-main">{COMPANY_INFO.showroomAddress}</dt>
                    <dd className="mt-0.5 text-xs text-ink-muted">{COMPANY_INFO.showroomLandmark}</dd>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
                  <a
                    href={COMPANY_INFO.phoneMainHref}
                    className="tabular-data font-semibold text-ink-main hover:text-walnut"
                  >
                    {COMPANY_INFO.phoneMainDisplay}
                  </a>
                  <span className="text-ink-muted">/</span>
                  <a
                    href={COMPANY_INFO.phoneAltHref}
                    className="tabular-data font-semibold text-ink-main hover:text-walnut"
                  >
                    {COMPANY_INFO.phoneAltDisplay}
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="break-all font-medium text-ink-main hover:text-walnut"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </dl>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={COMPANY_INFO.phoneMainHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-forge px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-forge-soft"
                >
                  <Phone className="h-4 w-4 text-walnut-soft" aria-hidden="true" />
                  <span>Sună: {COMPANY_INFO.phoneMainDisplay}</span>
                </a>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-border-timber bg-plaster px-4 py-2 text-xs font-semibold text-ink-main transition-colors hover:border-walnut hover:text-walnut"
                >
                  <MessageCircle className="h-4 w-4 text-open-green" aria-hidden="true" />
                  <span>Scrie pe WhatsApp</span>
                </a>
              </div>
            </div>

            {/* GDPR Map */}
            <div className="overflow-hidden rounded-2xl border border-border-timber bg-sheet">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-timber bg-birch px-4 py-2.5">
                <span className="text-xs font-semibold text-ink-main">
                  Localizare Google Maps · Valea Lupului
                </span>
                <a
                  href={COMPANY_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-walnut-deep hover:underline"
                >
                  Deschide în Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {mapsAllowed ? (
                <iframe
                  title="Hartă Showroom Woodwork Decor — Valea Lupului, Iași"
                  src={COMPANY_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-60 w-full border-0"
                />
              ) : (
                <div className="flex flex-col items-start justify-between gap-4 bg-forge p-5 text-white sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <p className="inline-flex items-center gap-2 text-sm font-semibold">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-walnut-soft" aria-hidden="true" />
                      Hartă externă protejată GDPR
                    </p>
                    <p className="text-xs leading-relaxed text-stone-300">
                      Harta Google Maps ({COMPANY_INFO.showroomAddress}) se încarcă doar la acordul
                      tău.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onAllowMaps}
                    className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center rounded-xl bg-walnut px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-walnut-hover sm:w-auto"
                  >
                    Încarcă harta
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right: Demo Custom Quote Form */}
          <div className="lg:col-span-6">
            <div
              id="formular-oferta"
              className="scroll-mt-28 rounded-3xl border border-border-timber bg-sheet p-5 shadow-sm sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-timber pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink-main">
                    Cere o ofertă personalizată!
                  </h3>
                  <p className="mt-1 text-xs text-ink-muted">
                    Mod Demo — solicitarea este simulată local, fără expediere către server.
                  </p>
                </div>
                <span className="rounded-full bg-walnut-soft px-3 py-1 text-xs font-semibold text-walnut-deep">
                  Mod Demo
                </span>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <div>
                  <label htmlFor="pd-prod" className="block text-sm font-semibold text-ink-main">
                    Produsul dorit
                  </label>
                  <select
                    id="pd-prod"
                    value={selectedProductId}
                    onChange={(e) => onSelectProductId(e.target.value)}
                    className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-timber bg-plaster px-3.5 py-2.5 text-sm text-ink-main focus:border-walnut focus:bg-sheet focus:outline-none"
                  >
                    <option value="">Alege produsul dorit (opțional)...</option>
                    {PRODUCT_LINES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pd-model" className="block text-sm font-semibold text-ink-main">
                      Cod model (opțional)
                    </label>
                    <input
                      id="pd-model"
                      type="text"
                      placeholder="Ex. Model #042"
                      value={selectedModelCode}
                      onChange={(e) => onSelectModelCode(e.target.value)}
                      className="tabular-data mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-timber bg-plaster px-3.5 py-2.5 text-sm text-ink-main focus:border-walnut focus:bg-sheet focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="pd-dims" className="block text-sm font-semibold text-ink-main">
                      Dimensiuni L × H cm (opțional)
                    </label>
                    <input
                      id="pd-dims"
                      type="text"
                      placeholder="Ex. 120 × 240 cm"
                      value={dimensions}
                      onChange={(e) => setDimensions(e.target.value)}
                      className="tabular-data mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-timber bg-plaster px-3.5 py-2.5 text-sm text-ink-main focus:border-walnut focus:bg-sheet focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="pd-finish" className="block text-sm font-semibold text-ink-main">
                    Culoare / Finisaj preferat (opțional)
                  </label>
                  <input
                    id="pd-finish"
                    type="text"
                    placeholder="Ex. Stejar Natur / Alb RAL 9010 / Antracit RAL 7016"
                    value={selectedFinishName}
                    onChange={(e) => onSelectFinishName(e.target.value)}
                    className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-timber bg-plaster px-3.5 py-2.5 text-sm text-ink-main focus:border-walnut focus:bg-sheet focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pd-name" className="block text-sm font-semibold text-ink-main">
                      Nume / Firmă
                    </label>
                    <input
                      id="pd-name"
                      type="text"
                      placeholder="Ex. Maria Ionescu"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-timber bg-plaster px-3.5 py-2.5 text-sm text-ink-main focus:border-walnut focus:bg-sheet focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pd-contact"
                      className="block text-sm font-semibold text-ink-main"
                    >
                      Telefon sau Email
                    </label>
                    <input
                      id="pd-contact"
                      type="text"
                      placeholder="07xx xxx xxx / email@..."
                      value={phoneOrEmail}
                      onChange={(e) => setPhoneOrEmail(e.target.value)}
                      className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-border-timber bg-plaster px-3.5 py-2.5 text-sm text-ink-main focus:border-walnut focus:bg-sheet focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="pd-notes" className="block text-sm font-semibold text-ink-main">
                    Detalii montaj / livrare (opțional)
                  </label>
                  <textarea
                    id="pd-notes"
                    rows={3}
                    placeholder="Specifică orașul de livrare, numărul de panouri sau dacă dorești și ramă metalică..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1.5 block w-full rounded-xl border border-border-timber bg-plaster px-3.5 py-2.5 text-sm text-ink-main focus:border-walnut focus:bg-sheet focus:outline-none"
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-ink-muted">
                  <input
                    type="checkbox"
                    checked={gdprAccepted}
                    onChange={(e) => setGdprAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-walnut"
                  />
                  <span>
                    Sunt de acord cu prelucrarea datelor exclusiv pentru estimarea ofertei conform{' '}
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="font-semibold text-walnut-deep underline underline-offset-2"
                    >
                      Politicii GDPR
                    </button>
                    .
                  </span>
                </label>

                {error ? (
                  <p role="alert" className="rounded-xl bg-walnut-soft px-3.5 py-2.5 text-xs font-medium text-walnut-deep">
                    {error}
                  </p>
                ) : null}

                {demoSubmitted ? (
                  <div
                    role="status"
                    className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs leading-relaxed text-emerald-950"
                  >
                    <p className="inline-flex items-center gap-1.5 font-semibold">
                      <CheckCircle2 className="h-4 w-4 text-open-green" aria-hidden="true" />
                      Cerere validată în Mod Demo
                    </p>
                    <p className="mt-1">
                      Mulțumim, <strong>{demoSubmitted.name}</strong>! Cererea pentru{' '}
                      <strong>{demoSubmitted.summary}</strong> a fost simulată cu succes. Pentru
                      ofertare reală directă, sună la{' '}
                      <a href={COMPANY_INFO.phoneMainHref} className="tabular-data font-semibold underline">
                        {COMPANY_INFO.phoneMainDisplay}
                      </a>
                      .
                    </p>
                  </div>
                ) : null}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-walnut px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-walnut-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-walnut focus-visible:ring-offset-2"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Trimite cererea de ofertă (Demo)</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
