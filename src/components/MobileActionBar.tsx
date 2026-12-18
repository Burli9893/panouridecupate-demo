import { FileText, Grid, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/panouriData';

export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border-timber bg-sheet/95 px-3 pt-2 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-3 gap-2 pb-2">
        <a
          href={COMPANY_INFO.phoneMainHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-border-timber bg-plaster px-2 text-xs font-semibold text-ink-main"
        >
          <Phone className="h-3.5 w-3.5 text-walnut" aria-hidden="true" />
          <span>Sună</span>
        </a>
        <a
          href="#modele"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-border-timber bg-plaster px-2 text-xs font-semibold text-ink-main"
        >
          <Grid className="h-3.5 w-3.5 text-walnut" aria-hidden="true" />
          <span>282 Modele</span>
        </a>
        <a
          href="#formular-oferta"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-walnut px-2 text-xs font-semibold text-white"
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Ofertă</span>
        </a>
      </div>
    </div>
  );
}
