const getImageUrl = (filename) => {
  return new URL(`../assets/images/${filename}`, import.meta.url).href
}

export const artworks = [
  // Fila 1
  {
    id: 'busto-sereno-i',
    title: 'Busto Sereno I',
    price: '$480.000',
    year: '2026',
    technique: 'Yeso patinado y carga mineral sobre base de piedra',
    dimensions: '38 × 24 × 22 cm',
    edition: 'Pieza única · Certificado firmado',
    aspectClass: 'aspect-[4/4.3]',
    image: getImageUrl('busto-sereno-1.jpg'),
    description: 'Estudio escultórico de serenidad clásica donde la textura porosa del yeso y los pigmentos minerales apagados suavizan el volumen anatómico.'
  },
  {
    id: 'retrato-en-azul-humo-i',
    title: 'Retrato en Azul Humo I',
    price: '$650.000',
    year: '2026',
    technique: 'Mosaico artesanal en teselas de gres esmaltado y piedra natural',
    dimensions: '62 × 44 × 3 cm',
    edition: 'Pieza única · Lista para colgar',
    aspectClass: 'aspect-[3/4.1]',
    image: getImageUrl('retrato-azul-humo-1.jpg'),
    description: 'Composición figurativa construida tesela a tesela en una gama monocromática de azules humo, pizarra y detalles sutiles en tierra oxidada.'
  },
  {
    id: 'estudio-en-grafito-i',
    title: 'Estudio en Grafito I',
    price: '$540.000',
    year: '2026',
    technique: 'Mosaico en pizarra negra, basalto y gres carbón mate',
    dimensions: '42 × 46 × 3 cm',
    edition: 'Pieza única · Certificado firmado',
    aspectClass: 'aspect-[4/3.6]',
    image: getImageUrl('estudio-grafito-1.jpg'),
    description: 'Fragmento facial en clave baja que explora el contraste entre el corte geométrico de la piedra oscura y la suavidad del claroscuro clásico.'
  },

  // Fila 2
  {
    id: 'perfil-en-tierra-i',
    title: 'Perfil en Tierra I',
    price: '$590.000',
    year: '2026',
    technique: 'Relieve escultórico y mosaico en terracota, cal y piedra arena',
    dimensions: '54 × 40 × 4 cm',
    edition: 'Pieza única · Certificado firmado',
    aspectClass: 'aspect-[3/3.8]',
    image: getImageUrl('perfil-tierra-1.jpg'),
    description: 'Diálogo entre el bajo relieve figurativo y un entorno de teselas minerales en tonos tierra cálida, arena y arcilla cruda.'
  },
  {
    id: 'torso-en-yeso-i',
    title: 'Torso en Yeso I',
    price: '$520.000',
    year: '2026',
    technique: 'Vaciado en yeso cerámico con acabado mineral mate',
    dimensions: '45 × 32 × 18 cm',
    edition: 'Pieza única · Certificado firmado',
    aspectClass: 'aspect-[4/4.2]',
    image: getImageUrl('torso-yeso-1.jpg'),
    description: 'Fragmento anatómico de inspiración neoclásica despojado de ornamento, enfocado en la tensión silenciosa de la luz sobre la superficie blanca.'
  },
  {
    id: 'manos-en-cal-i',
    title: 'Manos en Cal I',
    price: '$460.000',
    year: '2026',
    technique: 'Relieve matérico en gres, cal y pigmento piedra apagado',
    dimensions: '36 × 42 × 3.5 cm',
    edition: 'Pieza única · Certificado firmado',
    aspectClass: 'aspect-[4/3.4]',
    image: getImageUrl('manos-cal-1.jpg'),
    description: 'Estudio íntimo sobre el gesto y el pliegue textil, trabajado en una paleta contenida de grises calizos y blancos rotos.'
  },

  // Fila 3
  {
    id: 'velo-en-pizarra-i',
    title: 'Velo en Pizarra I',
    price: '$610.000',
    year: '2026',
    technique: 'Técnica mixta matérica y grabado mineral sobre soporte rígido',
    dimensions: '60 × 43 × 3 cm',
    edition: 'Pieza única · Certificado firmado',
    aspectClass: 'aspect-[3/4]',
    image: getImageUrl('velo-pizarra-1.jpg'),
    description: 'Retrato velado de atmósfera contemplativa donde los pliegues generan ritmo vertical en tonos pizarra y ceniza.'
  },
  {
    id: 'mirada-en-borgona-i',
    title: 'Mirada en Borgoña I',
    price: '$490.000',
    year: '2026',
    technique: 'Mosaico en gres teñido, piedra volcánica y óxido borgoña seco',
    dimensions: '40 × 40 × 3 cm',
    edition: 'Pieza única · Certificado firmado',
    aspectClass: 'aspect-square',
    image: getImageUrl('mirada-borgona-1.jpg'),
    description: 'Encuadre íntimo centrado en la expresión de la mirada, construido mediante fragmentos irregulares en tonos borgoña seco y tierra oscura.'
  },
  {
    id: 'vasija-pliegue-i',
    title: 'Vasija Pliegue I',
    price: '$340.000',
    year: '2026',
    technique: 'Cerámica de gres modelada a mano con engobe carbón mate',
    dimensions: '28 × 26 × 25 cm',
    edition: 'Pieza única · Objeto escultórico',
    aspectClass: 'aspect-[4/4.2]',
    image: getImageUrl('vasija-pliegue-1.jpg'),
    description: 'Objeto escultórico de volumen orgánico caracterizado por un pliegue lateral profundo y una superficie táctil en negro mineral.'
  },

  // Fila 4
  {
    id: 'plato-silueta-i',
    title: 'Plato Silueta I',
    price: '$220.000',
    year: '2026',
    technique: 'Cerámica esmaltada en blanco hueso con incisión en azul pizarra',
    dimensions: '30 × 30 × 3.5 cm',
    edition: 'Edición limitada de estudio · N° 01/05',
    aspectClass: 'aspect-square',
    image: getImageUrl('plato-silueta-1.jpg'),
    description: 'Pieza cerámica de muro o colección con dibujo de línea continua que sintetiza un rostro clásico sobre esmalte satinado suave.'
  },
  {
    id: 'perfil-en-niebla-i',
    title: 'Perfil en Niebla I',
    price: '$470.000',
    year: '2026',
    technique: 'Relieve pictórico en yeso, cal y pigmento gris niebla',
    dimensions: '44 × 44 × 3 cm',
    edition: 'Pieza única · Certificado firmado',
    aspectClass: 'aspect-square',
    image: getImageUrl('perfil-niebla-1.jpg'),
    description: 'Composición de perfil inclinado donde las líneas suaves emergen de una superficie mineral en tonos niebla y piedra.'
  },
  {
    id: 'retrato-en-bruma-i',
    title: 'Retrato en Bruma I',
    price: '$630.000',
    year: '2026',
    technique: 'Técnica mixta sobre tabla con veladuras en azul niebla y grafito',
    dimensions: '64 × 45 × 3 cm',
    edition: 'Pieza única · Certificado firmado',
    aspectClass: 'aspect-[3/4.2]',
    image: getImageUrl('retrato-bruma-1.jpeg'),
    description: 'Perfil clásico en clave luminosa y etérea que cierra la serie con un equilibrio entre trazo delicado y textura mineral.'
  }
]