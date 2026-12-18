import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { COMPANY_INFO } from '../data/panouriData';
import { LiveScheduleStatus } from '../utils/schedule';

interface HeaderProps {
  scheduleStatus: LiveScheduleStatus;
  scrollProgress: number;
}

const NAV_LINKS = [
  { href: '#produse', label: 'Produse', mobileLabel: 'Panouri & Pereți despărțitori' },
  { href: '#modele', label: 'Modele', mobileLabel: 'Catalog complet (282 modele)' },
  { href: '#showroom', label: 'Showroom', mobileLabel: 'Atelier CNC & Showroom' },
  { href: '#contact', label: 'Contact', mobileLabel: 'Program, Adresă & Hartă' },
];

export default function Header({ scheduleStatus, scrollProgress }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-timber bg-sheet/95 backdrop-blur-md">
      {/* Transparent Demo Banner */}
      <div className="border-b border-white/10 bg-forge px-3 py-1.5 text-center text-xs leading-snug text-stone-200 sm:px-4">
        Concept demo redesenat pentru <span className="font-semibold text-white">panouridecupate.ro</span> ·
        S.C. Woodwork Decor S.R.L. Iași
      </div>

      <div className="mx-auto flex max-w-6xl flex-nowrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <a
          href="#acasa"
          className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-walnut"
        >
          <img
            src="./images/logo.png"
            alt="Sigla Metal & Lemn — Panouri Decupate Iași"
            width={34}
            height={44}
            className="h-9 w-auto shrink-0 object-contain sm:h-10"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-ink-main sm:text-base">
              Panouri Decupate
            </span>
            <span className="mt-0.5 text-xs font-medium text-ink-muted">Woodwork Decor · Iași</span>
          </span>
        </a>

        <nav aria-label="Meniu principal" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap rounded text-sm font-medium text-ink-muted transition-colors hover:text-walnut focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-walnut"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 flex-nowrap items-center gap-2">
          <div className="hidden shrink-0 whitespace-nowrap items-center gap-2 rounded-full border border-border-timber bg-plaster px-3 py-1.5 text-xs font-medium text-ink-main xl:inline-flex">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                scheduleStatus.isOpen ? 'bg-open-green' : 'bg-walnut'
              }`}
              aria-hidden="true"
            />
            <span>{scheduleStatus.statusLabel}</span>
          </div>

          <a
            href={COMPANY_INFO.phoneMainHref}
            className="hidden min-h-[40px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-border-timber bg-plaster px-3 py-2 text-sm font-semibold text-ink-main transition-colors hover:border-walnut sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-walnut" aria-hidden="true" />
            <span className="tabular-data">{COMPANY_INFO.phoneMainDisplay}</span>
          </a>

          <a
            href="#formular-oferta"
            className="inline-flex min-h-[40px] shrink-0 whitespace-nowrap items-center justify-center rounded-lg bg-walnut px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-walnut-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-walnut focus-visible:ring-offset-2 sm:px-4 sm:text-sm"
          >
            Cere ofertă
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Închide meniul' : 'Deschide meniul'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-timber text-ink-main transition-colors hover:bg-plaster lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Scroll indicator hairline */}
      <div className="h-[2px] w-full bg-birch" aria-hidden="true">
        <div
          className="h-full bg-walnut transition-[width] duration-75"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Meniu mobil"
          className="border-t border-border-timber bg-sheet px-4 pb-5 pt-3 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-border-timber">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-between text-base font-medium text-ink-main transition-colors hover:text-walnut"
              >
                <span>{link.mobileLabel}</span>
              </a>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-border-timber bg-plaster px-3.5 py-2.5 text-xs text-ink-muted">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                scheduleStatus.isOpen ? 'bg-open-green' : 'bg-walnut'
              }`}
              aria-hidden="true"
            />
            <span>
              {scheduleStatus.statusLabel} · {scheduleStatus.detailLabel}
            </span>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
