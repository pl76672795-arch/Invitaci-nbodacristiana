// Configuración central — Boda Cristiana de Sam & Edita
// Reemplaza aquí las fotos, canción, número de WhatsApp RSVP o vestimenta apenas los novios lo confirmen.
window.BODA_CONFIG = {
  novios: {
    el: 'Sam',
    ella: 'Edita',
    titulo: 'Sam & Edita',
    monograma: 'S & E',
  },
  fecha: {
    texto: 'Sábado 6 de febrero de 2027',
    corta: '06 · FEBRERO · 2027',
    diaSemana: 'SÁBADO',
    diaNumero: '6',
    mes: 'FEBRERO',
    anio: '2027',
    horaCeremonia: '3:00 p. m.',
    horaRecepcion: '6:30 p. m.',
    // Sábado 6 de febrero de 2027, 3:00 p. m. hora de Perú (UTC-5)
    iso: '2027-02-06T15:00:00-05:00',
  },
  padresNovio: [
    'Oswaldo Acosta Santisteban',
    'Elsa Gavina Acosta Abanto',
  ],
  padresNovia: [
    'Genaro Flores Suxe',
    'Rocina Bellodas More',
  ],
  padrinosReligioso: 'Willy Alexander Silva Samillan y Karla Maribel Bueno Senador',
  padrinosCivil: 'Javier Ars Lujan Alfaro y Erika Saraí Flores Bellodas',
  ceremonia: {
    titulo: 'Ceremonia Religiosa',
    lugar: 'Iglesia Los Andes',
    direccion: 'Huayna Cápac 1366, La Victoria',
    hora: '3:00 p. m.',
    // Verificar con los novios si desean reemplazar por un enlace corto exacto de la iglesia
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Iglesia+Los+Andes+Huayna+Capac+1366+La+Victoria+Chiclayo',
  },
  recepcion: {
    titulo: 'Recepción',
    lugar: 'Tres Raíces – Pomalca',
    referencia: 'Referencia: Villa Boro',
    hora: '6:30 p. m.',
    mapsUrl: 'https://maps.app.goo.gl/31mAGwAZ1TsPknYj6?g_st=aw',
  },
  vestimenta: {
    estilo: 'Formal / Elegante',
    nota: 'Agradecemos asistir con vestimenta formal y sobria acorde a la ocasión.',
  },
  regalos: {
    cuentaBancaria: '30505054446088',
    bancoEtiqueta: 'Cuenta Bancaria (BCP)',
    cci: '00230510505444608818',
    yape: '950 551 698',
    yapeSinEspacios: '950551698',
    qrYapeSrc: '', // Colocar 'assets/qr-yape.jpg' si los novios envían su QR
    direccionFisica: 'Av. Santa Victoria 896',
  },
  avisoAdultos: 'Amamos a los pequeños, pero en esta ocasión hemos preparado una celebración especial solo para adultos. ¡Gracias por comprendernos!',
  musica: {
    titulo: 'Nuestra Canción',
    subtitulo: 'Sam & Edita · Melodía de boda',
    // Cuando generemos la canción original, colócala en assets/musica.mp3 y actualiza src: 'assets/musica.mp3'
    src: '',
  },
  sobre: {
    imagen: 'assets/sobre-sam-edita.jpg',
    // Opcional: si luego animas el sobre en video, coloca 'assets/apertura-sobre.mp4'
    video: '',
  },
  // Reemplazar src con 'assets/foto-1.jpg', etc. apenas los novios envíen sus fotografías
  galeria: [
    { src: '', caption: 'Nuestro comienzo', etiqueta: 'Espacio listo para Foto 1' },
    { src: '', caption: 'Juntos en Su propósito', etiqueta: 'Espacio listo para Foto 2' },
    { src: '', caption: 'Promesa de amor', etiqueta: 'Espacio listo para Foto 3' },
    { src: '', caption: 'Camino al altar', etiqueta: 'Espacio listo para Foto 4' },
  ],
  // Confirmar con los novios el número exacto de WhatsApp para recibir confirmaciones RSVP (formato 51XXXXXXXXX)
  whatsappRSVP: '51950551698',
  disenoUrl: 'https://wa.me/51969277412',
}
