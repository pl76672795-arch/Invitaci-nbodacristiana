export const WEDDING_CONFIG = {
  couple: {
    groom: 'Sam',
    bride: 'Edita',
    display: 'Sam & Edita',
    monogram: 'S & E',
    tagline: 'Con la bendición de Dios',
    siteUrl: 'https://boda-sam-y-edita-2027.vercel.app/',
  },
  date: {
    iso: '2027-02-06T15:00:00-05:00',
    dayLabel: 'Sábado',
    dayNumber: '06',
    month: 'Febrero',
    year: '2027',
    fullText: 'Sábado 6 de Febrero de 2027',
    googleCalendarUrl:
      'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Boda+de+Sam+y+Edita&dates=20270206T200000Z/20270207T040000Z&details=Con+la+bendici%C3%B3n+de+Dios%2C+te+invitamos+a+celebrar+la+boda+de+Sam+y+Edita.&location=MMM+(Movimiento+Misionero+Mundial)+Los+Andes%2C+Huayna+C%C3%A1pac+1366%2C+La+Victoria%2C+Chiclayo',
  },
  verses: {
    hero: {
      text: '«Así que no son ya más dos, sino una sola carne; por tanto, lo que Dios juntó, no lo separe el hombre.»',
      ref: 'Mateo 19:6',
    },
    family: {
      text: '«Y si alguno prevaleciere contra uno, dos le resistirán; y cordón de tres dobleces no se rompe pronto.»',
      ref: 'Eclesiastés 4:12',
    },
    covenant: {
      text: '«El amor es sufrido, es benigno… todo lo sufre, todo lo cree, todo lo espera, todo lo soporta. El amor nunca deja de ser.»',
      ref: '1 Corintios 13:4–8',
    },
  },
  parents: {
    groom: {
      label: 'Padres del Novio',
      father: 'Oswaldo Acosta Santisteban',
      mother: 'Elsa Gabina Acosta Abanto',
    },
    bride: {
      label: 'Padres de la Novia',
      father: 'Genaro Flores Suxe',
      mother: 'Rocina Bellodas More',
    },
  },
  godparents: [
    {
      role: 'Padrinos de Matrimonio Religioso y Aros',
      names: 'Willy Alexander Silva Samillan y Karla Maribel Bueno Senador',
    },
    {
      role: 'Padrinos de Matrimonio Civil',
      names: 'Javier Ars Lujan Alfaro y Erika Saraí Flores Bellodas',
    },
  ],
  venues: {
    ceremony: {
      title: 'Ceremonia Religiosa',
      time: '3:00 p. m.',
      place: 'MMM (Movimiento Misionero Mundial) Los Andes',
      address: 'Huayna Cápac 1366, La Victoria',
      reference: 'Chiclayo, Perú',
      image: '/assets/iglesia-acuarela.jpg',
      mapsUrl:
        'https://maps.app.goo.gl/gVwxfKCy347MJAmr5?g_st=aw',
    },
    reception: {
      title: 'Recepción',
      time: '6:30 p. m.',
      place: 'Tres Raíces – Pomalca',
      address: 'Referencia: Villa Boro',
      reference: 'Chiclayo, Perú',
      image: '/assets/recepcion-jardin.jpg',
      mapsUrl: 'https://maps.app.goo.gl/31mAGwAZ1TsPknYj6?g_st=aw',
    },
  },
  timeline: [
    {
      time: '3:00 p. m.',
      title: 'Ceremonia Religiosa',
      detail: 'MMM (Movimiento Misionero Mundial) Los Andes · Unidos delante de Dios',
    },
    {
      time: '4:45 p. m.',
      title: 'Saludos y Fotografías',
      detail: 'Un momento especial junto a nuestra familia y seres queridos',
    },
    {
      time: '6:30 p. m.',
      title: 'Bienvenida en Recepción',
      detail: 'Tres Raíces – Pomalca (Referencia: Villa Boro)',
    },
    {
      time: '7:30 p. m.',
      title: 'Cena y Palabras de Bendición',
      detail: 'Compartiendo gratitud, música y alegría en familia',
    },
  ],
  gifts: {
    intro:
      'Tu presencia y tus oraciones son el mejor regalo que podemos recibir. Si deseas tener un detalle adicional con nosotros, puedes hacerlo mediante:',
    bank: {
      name: 'Cuenta Bancaria BCP',
      holder: 'Vlademiro Sam Acosta Acosta',
      account: '30505054446088',
      cci: '00230510505444608818',
    },
    yape: {
      number: '950551698',
      display: '950 551 698',
      holder: 'Vlademiro Sam Acosta Acosta',
      qr: '/assets/yape-qr.jpg',
    },
    physical: {
      label: 'Entrega de regalos físicos',
      address: 'Av. Santa Victoria 896',
    },
  },
  adultsOnly:
    '«Amamos a los pequeños, pero en esta ocasión hemos preparado una celebración especial solo para adultos. ¡Gracias por comprendernos!»',
  rsvp: {
    whatsappNumber: '51950551698',
  },
  tracks: [
    {
      id: 'si-me-dices-que-si',
      title: 'Si me dices que sí',
      subtitle: 'Balada romántica cristiana · Lado A',
      src: '/assets/musica.m4a',
    },
    {
      id: 'frente-al-altar',
      title: 'Frente al Altar',
      subtitle: 'Canción propia de Sam & Edita · Lado B',
      src: '/assets/frente-al-altar.m4a',
    },
  ],
  gallery: [
    {
      src: '/assets/foto-destacada.jpg',
      caption: 'Sam & Edita · Unidos delante de Dios',
      portrait: false,
    },
    {
      src: '/assets/foto-1.jpg',
      caption: 'Nuestras iniciales, nuestra historia',
      portrait: true,
    },
    {
      src: '/assets/foto-2.jpg',
      caption: 'Con amor y gratitud en el corazón',
      portrait: true,
    },
    {
      src: '/assets/foto-3.jpg',
      caption: 'Caminando juntos de la mano de Dios',
      portrait: false,
    },
    {
      src: '/assets/foto-4.jpg',
      caption: 'Sonrisas que celebran un nuevo comienzo',
      portrait: false,
    },
    {
      src: '/assets/foto-5.jpg',
      caption: 'Mirando hacia el futuro con fe',
      portrait: false,
    },
  ],
  media: {
    envelopePoster: '/assets/sobre-sam-edita.jpg',
    envelopeVideo: '/assets/apertura-sobre.mp4',
    heroBackdrop: '/assets/hero-santuario.jpg',
    oliveFrame: '/assets/marco-olivo-rosas.jpg',
    calendarVideo: '/assets/calendario-6.mp4',
    ringsBanner: '/assets/aros-boda-oro.jpg',
    giftsArt: '/assets/regalos-acuarela.jpg',
  },
  branding: {
    label: 'Diseñado por CyP Invitaciones',
    whatsappUrl:
      'https://wa.me/51969277412?text=Hola%20CyP%20Invitaciones%2C%20vi%20la%20invitaci%C3%B3n%20de%20boda%20de%20Sam%20y%20Edita%20y%20quisiera%20pedir%20una%20igual.',
    catalogUrl: 'https://cyp-catalogo-evento.vercel.app/',
  },
}
