import { X } from 'lucide-react';
import { COMPANY_INFO } from '../data/panouriData';

export type LegalTab = 'gdpr' | 'termeni' | null;

interface LegalModalProps {
  tab: LegalTab;
  onChangeTab: (tab: LegalTab) => void;
}

export default function LegalModal({ tab, onChangeTab }: LegalModalProps) {
  if (!tab) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Informații legale"
      className="fixed inset-0 z-50 flex items-center justify-center bg-forge/75 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-timber bg-sheet p-5 text-ink-main shadow-2xl sm:p-7">
        <div className="flex items-center justify-between border-b border-border-timber pb-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onChangeTab('gdpr')}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold ${
                tab === 'gdpr' ? 'bg-forge text-white' : 'bg-plaster text-ink-muted'
              }`}
            >
              Politică GDPR
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('termeni')}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold ${
                tab === 'termeni' ? 'bg-forge text-white' : 'bg-plaster text-ink-muted'
              }`}
            >
              Termeni &amp; Condiții
            </button>
          </div>

          <button
            type="button"
            onClick={() => onChangeTab(null)}
            aria-label="Închide fereastra"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-timber hover:bg-plaster"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
          {tab === 'gdpr' ? (
            <>
              <h3 className="font-display text-lg font-bold text-ink-main">
                Prelucrarea datelor cu caracter personal (GDPR)
              </h3>
              <p>
                Această pagină este un concept demo propus pentru{' '}
                <strong>{COMPANY_INFO.domainDisplay}</strong> ({COMPANY_INFO.legalName}, CUI{' '}
                {COMPANY_INFO.cui}). Datele completate în formular sunt validate exclusiv local
                în browser și nu sunt transmise către terți.
              </p>
              <p>
                Pentru comenzi reale și oferte personalizate în producție, adresa oficială de
                contact este{' '}
                <a href={`mailto:${COMPANY_INFO.email}`} className="font-semibold text-walnut underline">
                  {COMPANY_INFO.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <h3 className="font-display text-lg font-bold text-ink-main">
                Termeni și condiții de utilizare (Concept Demo)
              </h3>
              <p>
                Toate cele 282 de modele traforate și datele firmei ({COMPANY_INFO.legalName},{' '}
                {COMPANY_INFO.showroomAddress}, program Luni–Vineri 09:00–15:00) sunt preluate din
                site-ul public <strong>panouridecupate.ro</strong>.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
