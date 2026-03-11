export const siteConfig = {
  name: 'Salon de Beleza DEIAN',
  tagline: 'Belleza con atención personalizada',
  description:
    'Años de experiencia cuidando a nuestras clientas en Panamá con dedicación, calidad y precios accesibles.',
  phone: '239-4562',
  whatsapp: 'https://wa.me/5072394562',
  address: 'Av. Pedro J. Ameglio, Ciudad de Panamá',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d-79.5199!3d8.9936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8f14e4efef5%3A0x6b0b0b0b0b0b0b0b!2sAv.+Pedro+J.+Ameglio%2C+Panam%C3%A1!5e0!3m2!1ses!2spa!4v1700000000000',
  googleMapsUrl: 'https://maps.google.com/?q=3H43+FQH+Panama',
  rating: 4.9,
  reviewCount: 3,
  hours: [
    { day: 'Lunes – Viernes', time: 'Por confirmar' },
    { day: 'Miércoles', time: '9:00 a.m. – 7:00 p.m.' },
    { day: 'Sábado', time: 'Por confirmar' },
    { day: 'Domingo', time: 'Por confirmar' },
  ],

  services: [
    {
      id: 'corte',
      name: 'Corte de Cabello',
      description: 'Cortes modernos y clásicos adaptados a tu estilo y tipo de rostro.',
      icon: 'scissors',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80',
    },
    {
      id: 'peinado',
      name: 'Peinado y Estilismo',
      description: 'Peinados para eventos especiales, bodas, graduaciones y uso diario.',
      icon: 'sparkle',
      image: 'https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=600&q=80',
    },
    {
      id: 'coloracion',
      name: 'Coloración y Tinte',
      description: 'Técnicas de coloración profesional: mechas, balayage, tintes de fantasía y más.',
      icon: 'palette',
      image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=600&q=80',
    },
    {
      id: 'tratamiento',
      name: 'Tratamientos Capilares',
      description: 'Hidratación profunda, keratina y reconstrucción para cabello sano y brillante.',
      icon: 'droplet',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80',
    },
    {
      id: 'manicure',
      name: 'Manicure',
      description: 'Cuidado y embellecimiento de manos con acabados duraderos y elegantes.',
      icon: 'hand',
      image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80',
    },
    {
      id: 'pedicure',
      name: 'Pedicure',
      description: 'Tratamiento completo de pies para lucir impecable en cada ocasión.',
      icon: 'foot',
      image: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?w=600&q=80',
    },
    {
      id: 'facial',
      name: 'Tratamientos Faciales',
      description: 'Limpieza facial, hidratación y cuidado de la piel para un rostro radiante.',
      icon: 'face',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80',
    },
    {
      id: 'maquillaje',
      name: 'Maquillaje',
      description: 'Maquillaje profesional para eventos, ocasiones especiales o uso cotidiano.',
      icon: 'brush',
      image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&q=80',
    },
  ],

  reviews: [
    {
      name: 'Aracelly Osorio',
      badge: 'Guía Local · 37 reseñas',
      rating: 5,
      text: 'Excelente la atención desde hace muchos años.',
    },
    {
      name: 'Mickey Mouse',
      badge: 'Guía Local · 24 reseñas',
      rating: 4,
      text: 'Hasta el momento excelente atención y buenos precios, las damas atendieron muy bien a mi esposa. Por lo demás, excelente.',
    },
    {
      name: 'Santos Iván García Meza',
      badge: 'Cliente verificado',
      rating: 5,
      text: 'Excelente atención.',
    },
  ],

  faq: [
    {
      question: '¿Necesito cita previa?',
      answer:
        'Recomendamos reservar tu cita con anticipación para garantizar tu espacio. Contáctanos por WhatsApp o teléfono para coordinar el horario que mejor te convenga.',
    },
    {
      question: '¿Cuáles son los días y horarios de atención?',
      answer:
        'Actualmente confirmamos atención los miércoles de 9:00 a.m. a 7:00 p.m. Contáctanos para confirmar disponibilidad el resto de la semana.',
    },
    {
      question: '¿Cuánto cuesta un corte de cabello?',
      answer:
        'Manejamos precios accesibles adaptados a cada servicio. Contáctanos por WhatsApp para recibir información actualizada sobre nuestras tarifas.',
    },
    {
      question: '¿Dónde están ubicados?',
      answer:
        'Estamos en Av. Pedro J. Ameglio, Ciudad de Panamá. Puedes encontrarnos fácilmente con el código de mapa 3H43+FQH.',
    },
    {
      question: '¿Realizan servicios para eventos especiales?',
      answer:
        'Sí, ofrecemos peinados y maquillaje para bodas, quinceañeras, graduaciones y todo tipo de eventos especiales. ¡Consulta disponibilidad!',
    },
  ],
}
