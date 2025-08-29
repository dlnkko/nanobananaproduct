// Configuración de imágenes para el efecto reveal
// Reemplaza las rutas con tus propias imágenes

export interface RevealImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  description: string;
}

export const revealImages: RevealImage[] = [
  {
    id: 'hero-1',
    src: '/images/reveal/hero-1.jpg', // Tu imagen grande 1
    alt: 'Transformación de producto con IA',
    title: 'De lo ordinario a lo extraordinario',
    description: 'Mira cómo la IA transforma tus productos básicos en presentaciones profesionales que venden'
  },
  {
    id: 'hero-2',
    src: '/images/reveal/hero-2.jpg', // Tu imagen grande 2
    alt: 'Estilos ilimitados para tu marca',
    title: 'Estilos que cuentan tu historia',
    description: 'Desde minimalista hasta extravagante, encuentra el estilo perfecto para tu audiencia'
  }
];
