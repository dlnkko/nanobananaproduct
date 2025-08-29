// Configuración de imágenes para la comparativa
// Reemplaza las rutas con tus propias imágenes

export interface ComparisonImage {
  inputImage: string;
  outputImage: string;
  title: string;
  description: string;
  category: 'product' | 'style' | 'mockup' | 'background' | 'lighting';
}

export const comparisonImages: ComparisonImage[] = [
  {
    inputImage: '/images/comparisons/product-before-1.jpg', // Tu imagen original
    outputImage: '/images/comparisons/product-after-1.jpg', // Tu imagen transformada
    title: 'Transformación de Producto',
    description: 'De foto básica a presentación profesional'
  },
  {
    inputImage: '/images/comparisons/product-before-2.jpg', // Tu imagen original
    outputImage: '/images/comparisons/product-after-2.jpg', // Tu imagen transformada
    title: 'Cambio de Estilo',
    description: 'Del minimalismo al lujo en segundos'
  },
  {
    inputImage: '/images/comparisons/product-before-3.jpg', // Tu imagen original
    outputImage: '/images/comparisons/product-after-3.jpg', // Tu imagen transformada
    title: 'Mockup Realista',
    description: 'Tu producto en cualquier entorno'
  },
  {
    inputImage: '/images/comparisons/product-before-4.jpg', // Tu imagen original
    outputImage: '/images/comparisons/product-after-4.jpg', // Tu imagen transformada
    title: 'Cambio de Fondo',
    description: 'De fondo blanco a escena profesional'
  },
  {
    inputImage: '/images/comparisons/product-before-5.jpg', // Tu imagen original
    outputImage: '/images/comparisons/product-after-5.jpg', // Tu imagen transformada
    title: 'Ajuste de Iluminación',
    description: 'Iluminación perfecta para tu producto'
  },
  {
    inputImage: '/images/comparisons/product-before-6.jpg', // Tu imagen original
    outputImage: '/images/comparisons/product-after-6.jpg', // Tu imagen transformada
    title: 'Composición Mejorada',
    description: 'Ángulos y disposición optimizados'
  }
];

// Configuración para mostrar en la landing page (primeras 3)
export const landingPageComparisons = comparisonImages.slice(0, 3);

// Configuración para mostrar en la página de ejemplos (todas)
export const allComparisons = comparisonImages;
