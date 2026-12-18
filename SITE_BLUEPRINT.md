# SITE_BLUEPRINT.md — Panouri Decupate (`panouridecupate.ro`)

Document intern creat conform regulii de aur a proiectului pentru a ști exact **ce s-a construit, de ce arată și funcționează așa, ce conține catalogul complet** și **cum trecem la produsul final**.

---

## 1. Concept vizual & Diferențiere (Lemn + Oțel Industrial)
- **Atmosferă luminoasă, fără AI slop:** Site-ul vechi `panouridecupate.ro` avea texte `Lorem ipsum`, layout greu tip Mobirise și toate cele 282 de modele încărcate deodată. Redesign-ul combină **tencuiala caldă aerisită (`#F6F3EE`)**, accente **Nuc Fumat (`#8C5327`)** și elemente **Oțel Industrial (`#1E2124`)**, fără fundaluri cu pătrățele sau texte de umplutură.
- **Imagini editoriale de interior + 282 modele reale:**
  - `public/images/logo.png` — Sigla reală a brandului.
  - `public/images/hero-interior-divider.webp` — Exemplu arhitectural de perete despărțitor CNC din stejar în ramă metalică neagră.
  - `public/images/craft-cnc-workshop.webp` — Detaliu de prelucrare CNC în lemn/MDF alături de profile metalice și paletar RAL.
  - `public/images/models/model-001.webp` … `model-282.webp` — **Toate cele 282 de modele reale** preluate de pe `panouridecupate.ro/modele.html`, convertite în WebP ușor și clasificate automat în `src/data/modelsCatalog.json` după proporție (`vertical` pentru pereți despărțitori vs `compact` pentru panouri de perete/pătrate).

---

## 2. Date reale colectate despre firmă (`src/data/panouriData.ts`)
- **Denumire comercială:** Panouri Decupate (`panouridecupate.ro`)
- **Firmă juridică:** S.C. Woodwork Decor S.R.L.
- **CUI / Reg. Com.:** `37452129` · `J22/1053/2017`
- **Punct de lucru & Showroom:** Str. Privighetoarea nr. 5, Valea Lupului, Iași *(vis-a-vis de Caremil / Casa Auto / reprezentanța Dacia)*
- **Sediu social:** Str. Ioan Gânju nr. 7, Iași
- **Telefoane:** `0737 680 380` · `0744 674 933`
- **Email:** `contact@metalsilemn.ro`
- **Program:** Luni – Vineri `09:00 – 15:00`, Sâmbătă – Duminică `Închis` (calculat live în `Europe/Bucharest`)
- **Rețea parteneră reală:** `www.prelucrareCNC.ro` · `www.metalsilemn.ro` · `www.portisigarduri.ro`
- **Avantaje reale:** `282+` modele 100% personalizabile din MDF de mare densitate, peste `300+` culori disponibile, transport în toată țara (gratuit la comenzi peste `3.000 lei`).

---

## 3. Harta componentelor și funcționalităților
- `src/components/Header.tsx` — Meniu sticky strict pe un singur rând cu logo-ul real `logo.png`, linkuri scurte (`Produse`, `Modele`, `Showroom`, `Contact`), status live și CTA `Cere ofertă` -> `#formular-oferta`.
- `src/components/Hero.tsx` — Prezentare aerisită cu `hero-interior-divider.webp`, metrici reale (`282 Modele`, `300+ Culori`, `> 3.000 lei Transport 0`), paralelax fin desktop și bandă CNC continuă.
- `src/components/ApplicationsSection.tsx` — Cele 3 categorii reale (*Panou decorativ traforat*, *Perete despărțitor*, *Alte decorațiuni*) + **Simulator interactiv de finisaje** (6 nuanțe lemn / RAL aplicate live pe o ramă foto).
- `src/components/ModelsCatalogSection.tsx` — Catalog rapid pentru **toate cele 282 modele reale**: căutare instant după număr (`001`–`282`), filtre pe orientare (*Toate (282)*, *Pereți despărțitori (207)*, *Panouri perete (75)*), afișare progresivă (12 inițial + „Încarcă încă 24”) și **Lightbox cu selector de finisaj** + buton **„Solicită ofertă pentru Model #XXX”** care precompletează modelul direct în formular.
- `src/components/AboutShowroomSection.tsx` — Prezentare MDF mare densitate, detalii showroom Valea Lupului și rețea parteneră (`prelucrareCNC.ro`, `metalsilemn.ro`, `portisigarduri.ro`).
- `src/components/ContactSection.tsx` — Program live, ambele telefoane + WhatsApp + email, hartă Google Maps protejată GDPR și formular cu produsul inițial gol (`""`) și câmp dedicat pentru codul modelului și dimensiuni (`L × H cm`).

---

## 4. Checklist de trecere la Produs Final (`panouridecupate.ro`)
1. **Fotografii reale din showroom / lucrări montate:** Dacă clientul trimite 4–8 poze reale cu panouri deja montate la clienți (living, scări, birouri, CNC-ul în lucru), le putem adăuga peste pozele editoriale din Hero și Despre noi.
2. **Conectare formular & ofertare:** Legarea formularului + câmpurilor de dimensiuni/cod model (`#001`–`#282`) direct pe `contact@metalsilemn.ro` și WhatsApp `0737 680 380`.
3. **Promoții sezoniere (`Oferte speciale`):** Dacă vor oferte active (pe site-ul vechi pagina era goală), activăm o bandă sau secțiune de oferte curente.
4. **Domeniu & SEO producție:** Înlăturăm banda `Concept demo`, configurăm redirecturi 301 de la `contact.html` / `despre.html` / `modele.html` / `oferte.html` ca să nu piardă indexarea Google actuală, și conectăm Search Console.
