export const contact = {
  phoneDisplay: '0825 22402',
  phoneHref: 'tel:+39082522402',
  whatsapp: 'https://wa.me/39082522402',
  street: 'Via Piave 55/57',
  city: '83100 Avellino',
  maps: 'https://www.google.com/maps/dir/?api=1&destination=Illusione+Ottica,+Via+Piave+55,+83100+Avellino+AV',
  mapsEmbed: 'https://www.google.com/maps?q=Illusione+Ottica,+Via+Piave+55,+83100+Avellino+AV&output=embed',
  instagram: 'https://www.instagram.com/illusioneotticaavellino/',
  instagramHandle: '@illusioneotticaavellino',
  facebook: 'https://www.facebook.com/illusione.ottica.3/',
}

// DA VERIFICARE con il negozio: orari indicativi, non presi dal sito o da Instagram.
export const hours: [string, string][] = [
  ['Lunedì – Sabato', '9:00–13:00 · 16:30–20:00'],
  ['Domenica', 'Chiuso'],
]

export const freeServices = [
  {
    chart: 'CHECK-UP',
    decimi: '2/10',
    title: 'Check-up visivo',
    text: "Un controllo gratuito dell'efficienza visiva. In pochi minuti sai se le lenti che porti sono ancora quelle giuste.",
    img: '/img/esame-vista',
    alt: 'Un ottico controlla la vista di un cliente con un oftalmoscopio',
  },
  {
    chart: 'CONSEGNA',
    decimi: '5/10',
    title: 'Consegna a domicilio',
    text: 'Occhiali e lenti a contatto arrivano a casa tua senza costi, ovunque ad Avellino.',
    img: '/img/mani-occhiali',
    alt: 'Mani che porgono un paio di occhiali rotondi',
  },
  {
    chart: 'LABORATORIO',
    decimi: '8/10',
    title: 'Assistenza e riparazione',
    text: 'Il laboratorio è dentro il negozio: viti, aste, lucidatura e montaggio lenti, subito.',
    img: '/img/lucidatura',
    alt: 'Lucidatura di una lente alla mola del laboratorio',
  },
  {
    chart: 'LENTI A CONTATTO',
    decimi: '10/10',
    title: 'Prima applicazione LAC',
    text: 'La prima applicazione e il controllo delle lenti a contatto li facciamo insieme, in negozio, gratis.',
    img: '/img/ritratto-sorriso',
    alt: 'Ritratto di una donna sorridente senza occhiali',
  },
]

export const collections = [
  { title: 'Occhiali da vista', img: '/img/parete-montature', alt: 'Parete di montature da vista esposte in file ordinate' },
  { title: 'Occhiali da sole', img: '/img/mensole-sole', alt: 'Occhiali da sole su mensole illuminate' },
  { title: 'Montature donna', img: '/img/ritratto-donna', alt: 'Ritratto di una donna su fondo grigio' },
  { title: 'Montature uomo', img: '/img/ritratto-uomo', alt: 'Uomo con occhiali da vista e maglione bordeaux' },
]
