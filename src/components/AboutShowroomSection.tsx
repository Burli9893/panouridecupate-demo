import { Building2, ExternalLink, MapPin, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, ORDER_STEPS } from '../data/panouriData';
import { useReveal } from '../hooks/useReveal';

export default function AboutShowroomSection() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="showroom"
      ref={ref}
      className="border-b border-border-timber bg-sheet py-16 text-ink-main sm:py-20 lg:py-24"
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 reveal-block ${visible ? 'is-visible' : ''}`}>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Craft CNC Workshop Visual */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-border-timber bg-forge p-3 shadow-sm">
              <img
                src="./images/craft-cnc-workshop.webp"
                alt="Detaliu prelucrare CNC în stejar și MDF de mare densitate lângă profile industriale din oțel"
                width={960}
                height={720}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-3 text-xs text-stone-300">
                <span className="font-semibold text-white">
                  {COMPANY_INFO.legalName} · Producție proprie CNC
                </span>
                <span className="tabular-data">Reg. Com. {COMPANY_INFO.regCom}</span>
              </div>
            </div>
          </div>

          {/* Right: Showroom & Partner Network */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
              Prelucrare CNC în Iași — Showroom Valea Lupului
            </h2>

            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Panourile noastre decorative sunt realizate din MDF de mare densitate, oferind o
              stabilitate și rezistență mecanică superioară în timp. Fiecare lucrare este debitată
              digital pe utilaje CNC și finisată atent pentru montaj curat.
            </p>

            {/* 3-Step Custom Order Flow */}
            <ol className="mt-6 divide-y divide-border-timber rounded-2xl border border-border-timber bg-plaster">
              {ORDER_STEPS.map((st) => (
                <li key={st.step} className="flex items-start gap-3.5 p-4">
                  <span className="tabular-data inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forge text-xs font-bold text-white">
                    {st.step}
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-ink-main">{st.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">{st.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Address & Partner Ecosystem */}
            <div className="mt-6 space-y-3 rounded-2xl border border-border-timber bg-plaster/70 p-4 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-ink-main">Showroom &amp; Punct de lucru:</span>{' '}
                  <span className="text-ink-muted">
                    {COMPANY_INFO.showroomAddress} ({COMPANY_INFO.showroomLandmark})
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-ink-main">Sediu social:</span>{' '}
                  <span className="text-ink-muted">{COMPANY_INFO.legalAddress}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-border-timber pt-3">
                <span className="inline-flex items-center gap-1.5 font-semibold text-ink-main">
                  <ShieldCheck className="h-4 w-4 text-walnut" aria-hidden="true" />
                  Parteneri rețea:
                </span>
                {COMPANY_INFO.partners.map((p) => (
                  <a
                    key={p.name}
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-border-timber bg-sheet px-2.5 py-1 text-xs font-medium text-walnut-deep hover:border-walnut"
                  >
                    {p.name}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
