export interface ProductApplication {
  id: string;
  name: string;
  tag: string;
  summary: string;
  specs: string[];
}

export interface FinishSwatch {
  id: string;
  name: string;
  code: string;
  panelHex: string;
  frameHex: string;
  backingHex: string;
  note: string;
}

export const COMPANY_INFO = {
  brand: 'Panouri Decupate',
  domainDisplay: 'panouridecupate.ro',
  legalName: 'S.C. Woodwork Decor S.R.L.',
  cui: '37452129',
  regCom: 'J22/1053/2017',
  showroomAddress: 'Str. Privighetoarea nr. 5, Valea Lupului, Iași',
  showroomLandmark: 'vis-a-vis de Caremil / Casa Auto / reprezentanța Dacia',
  legalAddress: 'Str. Ioan Gânju nr. 7, Iași, România',
  phoneMainDisplay: '0737 680 380',
  phoneMainHref: 'tel:+40737680380',
  phoneAltDisplay: '0744 674 933',
  phoneAltHref: 'tel:+40744674933',
  whatsappHref:
    'https://wa.me/40737680380?text=Bun%C4%83%20ziua!%20Doresc%20o%20ofert%C4%83%20pentru%20panouri%20decorative%20CNC.',
  email: 'contact@metalsilemn.ro',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Strada+Privighetoarea+5+Valea+Lupului+Iasi',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Strada+Privighetoarea+5,+Valea+Lupului,+Ia%C8%99i&output=embed',
  headline: 'Panouri decorative traforate CNC — lemn, MDF și precizie industrială.',
  subheadline:
    'Panourile noastre decorative sunt realizate din MDF de mare densitate, asigurând rezistență mecanică excelentă în timp. Peste 282 de modele personalizabile, vopsite în peste 300 de culori, livrate din Valea Lupului, Iași în toată țara.',
  partners: [
    { name: 'prelucrareCNC.ro', url: 'https://www.prelucrarecnc.ro/' },
    { name: 'metalsilemn.ro', url: 'https://www.metalsilemn.ro/' },
    { name: 'portisigarduri.ro', url: 'https://www.portisigarduri.ro/' },
  ],
};

export const PRODUCT_LINES: ProductApplication[] = [
  {
    id: 'Panou decorativ traforat',
    name: 'Panouri decorative traforate pe perete',
    tag: 'MDF de mare densitate',
    summary:
      'Placări decorative montate pe pereți de accent în living, dormitor, recepții sau birouri — vopsite în peste 300 de nuanțe RAL mate ori satinate.',
    specs: [
      'Grosimi și dimensiuni personalizate la milimetru',
      'Muchii curate prelucrate CNC, finisaj neted',
      'Livrare națională, gratuită la comenzi peste 3.000 lei',
    ],
  },
  {
    id: 'Perete despartitor',
    name: 'Pereți despărțitori traforați & Rame metalice',
    tag: 'Separare fără blocarea luminii',
    summary:
      'Delimităm zone de dining, holuri, scări interioare sau open-space-uri comerciale prin panouri verticale traforate ce lasă lumina naturală să circule.',
    specs: [
      '207 modele optimizate pe format înalt vertical',
      'Integrabile în rame industriale din oțel vopsit electrostatic',
      'Rigiditate structurală din MDF de înaltă densitate',
    ],
  },
  {
    id: 'Alte decoratiuni',
    name: 'Decorațiuni arhitecturale & Proiecte CNC',
    tag: 'Horeca, birouri, balustrade',
    summary:
      'Măști decorative pentru calorifere, riflaje CNC, inserții pentru uși, tavane decorative sau elemente personalizate după schița arhitectului.',
    specs: [
      'Peste 300 de culori disponibile la comandă',
      'Consultanță tehnică la showroom Valea Lupului',
      'Posibilitate integrare metal + lemn via Metal & Lemn',
    ],
  },
];

export const FINISH_SWATCHES: FinishSwatch[] = [
  {
    id: 'stejar',
    name: 'Stejar Natur',
    code: 'Furnir / Ton lemn',
    panelHex: '#B6895B',
    frameHex: '#1E2124',
    backingHex: '#F3EEE7',
    note: 'Căldură naturală de lemn asociată cu profil negru industrial.',
  },
  {
    id: 'nuc',
    name: 'Nuc Fumat',
    code: 'Lemnos închis',
    panelHex: '#6E4528',
    frameHex: '#1E2124',
    backingHex: '#EDE6DC',
    note: 'Contrast rafinat pentru livinguri luminoase și biblioteci.',
  },
  {
    id: 'alb-9010',
    name: 'Alb Fildeș',
    code: 'RAL 9010 Mat',
    panelHex: '#F5F3EE',
    frameHex: '#8C5327',
    backingHex: '#D8CFC4',
    note: 'Minimalism discret care mărește vizual spațiul.',
  },
  {
    id: 'antracit-7016',
    name: 'Gri Antracit',
    code: 'RAL 7016',
    panelHex: '#3A4048',
    frameHex: '#1E2124',
    backingHex: '#EAE4DA',
    note: 'Finisaj contemporan industrial foarte cerut în birouri și holuri.',
  },
  {
    id: 'negru-9005',
    name: 'Negru Industrial',
    code: 'RAL 9005 Mat',
    panelHex: '#1E2124',
    frameHex: '#8C5327',
    backingHex: '#EFEAE2',
    note: 'Accent arhitectural puternic pe pereți albi sau din beton.',
  },
  {
    id: 'salvie',
    name: 'Verde Salvie',
    code: 'RAL 6021 Mat',
    panelHex: '#6C7D68',
    frameHex: '#2A2F35',
    backingHex: '#F4F0E9',
    note: 'Inspirație botanică, calmă pentru dormitoare și cafenele.',
  },
];

export const ORDER_STEPS = [
  {
    step: '01',
    title: 'Alegi codul modelului (#001 – #282)',
    detail: 'Explorezi cele 282 de modele reale din catalog sau ne trimiți un desen propriu.',
  },
  {
    step: '02',
    title: 'Stabilești dimensiunea & culoarea',
    detail: 'Croim la dimensiunea exactă a golului și vopsim în oricare din cele 300+ culori.',
  },
  {
    step: '03',
    title: 'Debitare CNC & Livrare națională',
    detail: 'Producem în atelierul din Valea Lupului, Iași — transport gratuit peste 3.000 lei.',
  },
];
