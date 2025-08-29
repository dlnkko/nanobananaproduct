# 🖼️ Configuración de Imágenes de Comparativa

## 📁 Estructura de Carpetas

Crea la siguiente estructura en tu proyecto:

```
public/
└── images/
    └── comparisons/
        ├── product-before-1.jpg    # Tu imagen original 1
        ├── product-after-1.jpg     # Tu imagen transformada 1
        ├── product-before-2.jpg    # Tu imagen original 2
        ├── product-after-2.jpg     # Tu imagen transformada 2
        ├── product-before-3.jpg    # Tu imagen original 3
        ├── product-after-3.jpg     # Tu imagen transformada 3
        ├── product-before-4.jpg    # Tu imagen original 4
        ├── product-after-4.jpg     # Tu imagen transformada 4
        ├── product-before-5.jpg    # Tu imagen original 5
        ├── product-after-5.jpg     # Tu imagen transformada 5
        ├── product-before-6.jpg    # Tu imagen original 6
        └── product-after-6.jpg     # Tu imagen transformada 6
```

## 🎯 Tipos de Comparativas

### 1. **Transformación de Producto** (`product-before-1.jpg` → `product-after-1.jpg`)
- **Antes**: Foto básica de tu producto (fondo blanco, iluminación simple)
- **Después**: Mismo producto con fondo profesional, iluminación de estudio
- **Ejemplo**: Zapatilla en mesa → Zapatilla en contexto deportivo

### 2. **Cambio de Estilo** (`product-before-2.jpg` → `product-after-2.jpg`)
- **Antes**: Producto en estilo minimalista
- **Después**: Mismo producto en estilo lujoso/premium
- **Ejemplo**: Reloj simple → Reloj con elementos dorados y elegantes

### 3. **Mockup Realista** (`product-before-3.jpg` → `product-after-3.jpg`)
- **Antes**: Producto aislado
- **Después**: Producto en contexto de uso real
- **Ejemplo**: Teléfono solo → Teléfono en mano de usuario

### 4. **Cambio de Fondo** (`product-before-4.jpg` → `product-after-4.jpg`)
- **Antes**: Producto con fondo blanco
- **Después**: Producto con fondo temático
- **Ejemplo**: Cámara en mesa → Cámara en paisaje natural

### 5. **Ajuste de Iluminación** (`product-before-5.jpg` → `product-after-5.jpg`)
- **Antes**: Producto con iluminación básica
- **Después**: Producto con iluminación dramática/profesional
- **Ejemplo**: Joya con luz normal → Joya con iluminación de estudio

### 6. **Composición Mejorada** (`product-before-6.jpg` → `product-after-6.jpg`)
- **Antes**: Producto desde ángulo básico
- **Después**: Producto desde ángulo profesional
- **Ejemplo**: Producto frontal → Producto desde ángulo 3/4

## 📐 Especificaciones Técnicas

### **Formato de Imagen**
- **Formato**: JPG o PNG
- **Resolución**: Mínimo 800x600px, recomendado 1200x900px
- **Tamaño**: Máximo 2MB por imagen
- **Aspecto**: Preferiblemente cuadrado o 4:3

### **Calidad de Imagen**
- **Antes**: Imagen clara y bien enfocada
- **Después**: Misma calidad, pero con transformación visible
- **Consistencia**: Mantener el mismo producto en ambas imágenes

## 🔧 Personalización

### **Modificar Títulos y Descripciones**
Edita el archivo `src/config/comparison-images.ts`:

```typescript
export const comparisonImages: ComparisonImage[] = [
  {
    inputImage: '/images/comparisons/tu-imagen-antes.jpg',
    outputImage: '/images/comparisons/tu-imagen-despues.jpg',
    title: 'Tu Título Personalizado',
    description: 'Tu descripción personalizada'
  },
  // ... más comparativas
];
```

### **Cambiar Número de Comparativas**
En la landing page se muestran las primeras 3 por defecto:

```typescript
// Para mostrar solo 2
export const landingPageComparisons = comparisonImages.slice(0, 2);

// Para mostrar todas
export const landingPageComparisons = comparisonImages;
```

## 🚀 Consejos para Mejores Resultados

### **Selección de Imágenes**
1. **Producto Claro**: El producto debe ser el protagonista
2. **Fondo Simple**: Fondo neutro para la imagen "antes"
3. **Transformación Visible**: El cambio debe ser obvio
4. **Calidad Consistente**: Ambas imágenes deben tener la misma calidad

### **Tipos de Productos Recomendados**
- **Electrónicos**: Teléfonos, laptops, cámaras
- **Moda**: Ropa, zapatos, accesorios
- **Hogar**: Muebles, decoración, electrodomésticos
- **Beauty**: Cosméticos, perfumes, productos de cuidado
- **Alimentos**: Productos gourmet, bebidas, snacks

### **Estilos de Transformación**
- **Fondo**: De blanco a escena temática
- **Iluminación**: De básica a dramática
- **Contexto**: De aislado a integrado
- **Estilo**: De minimalista a extravagante
- **Composición**: De frontal a angular

## 📱 Responsive Design

Las imágenes se adaptan automáticamente a:
- **Desktop**: Grid de 3 columnas
- **Tablet**: Grid de 2 columnas  
- **Mobile**: Grid de 1 columna

## 🎨 Personalización de Estilos

### **Colores de los Badges**
```css
/* Antes */
.bg-blue-100 text-blue-800

/* Después */
.bg-green-100 text-green-800
```

### **Bordes de las Imágenes**
```css
/* Antes */
border-dashed border-gray-300

/* Después */
border-solid border-green-300
```

## 🔍 Verificación

Después de configurar las imágenes:

1. **Verifica las rutas** en `src/config/comparison-images.ts`
2. **Prueba la aplicación** en modo desarrollo
3. **Verifica el responsive** en diferentes dispositivos
4. **Optimiza las imágenes** si es necesario

## 📞 Soporte

Si tienes problemas con la configuración:
1. Verifica que las rutas sean correctas
2. Asegúrate de que las imágenes existan en la carpeta `public`
3. Verifica el formato y tamaño de las imágenes
4. Revisa la consola del navegador para errores

---

**¡Con estas imágenes de comparativa, tu landing page mostrará el poder real de Nano Banana! 🍌✨**
