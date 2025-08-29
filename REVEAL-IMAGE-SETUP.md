# 🖼️ Configuración de Imágenes de Reveal

## 🎯 **¿Qué es el efecto Reveal?**

El efecto reveal es un sistema donde mientras haces scroll (tanto hacia arriba como hacia abajo), se van revelando cuadros grandes que ocupan toda la anchura de la pantalla. Cada cuadro contiene una imagen grande con texto superpuesto, creando una experiencia inmersiva y visualmente impactante.

## 📁 **Estructura de Carpetas**

Crea la siguiente estructura en tu proyecto:

```
public/
└── images/
    └── reveal/
        ├── hero-1.jpg    # Tu imagen grande 1
        └── hero-2.jpg    # Tu imagen grande 2
```

## 🎨 **Especificaciones de las Imágenes**

### **Dimensiones Recomendadas**
- **Ancho**: Mínimo 1920px (ideal para pantallas grandes)
- **Alto**: Mínimo 1080px (formato 16:9)
- **Formato**: JPG o PNG
- **Tamaño**: Máximo 5MB por imagen
- **Calidad**: Alta resolución para pantallas retina

### **Tipos de Imágenes Recomendadas**

#### **1. Hero-1: Transformación de Producto**
- **Contenido**: Antes/después de un producto
- **Estilo**: Dramático, impacto visual fuerte
- **Ejemplo**: Producto básico vs. producto transformado profesionalmente

#### **2. Hero-2: Estilos y Variaciones**
- **Contenido**: Múltiples estilos del mismo producto
- **Estilo**: Colorido, variado, creativo
- **Ejemplo**: Grid de diferentes estilos aplicados

## 🔧 **Personalización del Contenido**

### **Modificar Títulos y Descripciones**
Edita el archivo `src/config/reveal-images.ts`:

```typescript
export const revealImages: RevealImage[] = [
  {
    id: 'hero-1',
    src: '/images/reveal/tu-imagen-1.jpg',
    alt: 'Tu descripción de imagen',
    title: 'Tu Título Impactante',
    description: 'Tu descripción persuasiva que convence'
  },
  {
    id: 'hero-2',
    src: '/images/reveal/tu-imagen-2.jpg',
    alt: 'Tu descripción de imagen',
    title: 'Tu Segundo Título',
    description: 'Tu segunda descripción persuasiva'
  }
];
```

### **Cambiar Número de Imágenes**
```typescript
// Para mostrar solo 1 imagen
export const revealImages: RevealImage[] = [
  // ... tu imagen
];

// Para mostrar más de 2
export const revealImages: RevealImage[] = [
  // ... tus imágenes adicionales
];
```

## 🎭 **Efectos Visuales Incluidos**

### **Animaciones Bidireccionales**
- **Scroll Down**: Las imágenes aparecen gradualmente
- **Scroll Up**: Las imágenes desaparecen gradualmente
- **Fade In/Out**: Opacidad que cambia según la visibilidad
- **Slide Up/Down**: Efecto de deslizamiento en ambas direcciones
- **Scale**: Ligero escalado para mayor impacto visual

### **Timing y Transiciones**
- **Duración**: 1 segundo de duración con easing suave
- **Threshold**: Se activa cuando el 50% de la imagen es visible
- **Margen**: Control preciso con margen de 100px

### **Efectos de Hover**
- **Scale**: Las imágenes se agrandan ligeramente al pasar el mouse
- **Transition**: Transiciones suaves de 1 segundo

### **Overlay y Texto**
- **Gradiente**: Overlay negro transparente para legibilidad
- **Texto**: Títulos grandes y descripciones claras
- **Contador**: Indicador de progreso (1 de 2, 2 de 2)

## 📱 **Responsive Design**

### **Desktop (1920px+)**
- Imágenes a pantalla completa
- Títulos de 7xl (72px)
- Descripciones de 2xl (24px)

### **Tablet (768px - 1024px)**
- Imágenes adaptadas
- Títulos de 6xl (60px)
- Descripciones de xl (20px)

### **Mobile (< 768px)**
- Imágenes optimizadas para móvil
- Títulos de 5xl (48px)
- Descripciones de lg (18px)

## 🚀 **Consejos para Mejores Resultados**

### **Selección de Imágenes**
1. **Alta Calidad**: Usa imágenes de stock premium o fotos profesionales
2. **Contraste**: Asegúrate de que el texto sea legible sobre la imagen
3. **Coherencia**: Mantén un estilo visual consistente entre ambas imágenes
4. **Impacto**: Cada imagen debe contar una historia diferente y complementaria

### **Optimización**
1. **Compresión**: Optimiza las imágenes para web sin perder calidad
2. **Formatos**: Usa WebP si es posible, JPG como respaldo
3. **Lazy Loading**: Las imágenes se cargan automáticamente según el scroll

### **Contenido del Texto**
1. **Títulos Cortos**: Máximo 5-7 palabras
2. **Descripciones Claras**: Explica el beneficio, no solo la característica
3. **Llamadas a la Acción**: Incluye palabras persuasivas
4. **Secuencia Lógica**: La segunda imagen debe complementar a la primera

## 🔍 **Verificación y Testing**

### **Checklist de Verificación**
- [ ] Las imágenes se cargan correctamente
- [ ] El efecto reveal funciona al hacer scroll hacia abajo
- [ ] El efecto reveal funciona al hacer scroll hacia arriba
- [ ] Los textos son legibles sobre las imágenes
- [ ] El responsive funciona en diferentes dispositivos
- [ ] Las animaciones son suaves y atractivas en ambas direcciones

### **Testing en Diferentes Dispositivos**
1. **Desktop**: Verifica el efecto completo en ambas direcciones
2. **Tablet**: Prueba el comportamiento intermedio
3. **Mobile**: Asegúrate de que funcione bien en pantallas pequeñas

## 📞 **Soporte Técnico**

### **Problemas Comunes**
1. **Imágenes no se cargan**: Verifica las rutas en `src/config/reveal-images.ts`
2. **Efecto no funciona**: Asegúrate de que las imágenes tengan las dimensiones correctas
3. **Texto no legible**: Ajusta el overlay o el contraste de las imágenes
4. **Animación solo funciona en una dirección**: Verifica que el IntersectionObserver esté configurado correctamente

### **Debugging**
- Revisa la consola del navegador para errores
- Verifica que las imágenes existan en la carpeta `public`
- Comprueba que los nombres de archivo coincidan exactamente
- Testea el scroll en ambas direcciones

---

## ✨ **Resultado Final**

Con esta configuración tendrás:
- **2 imágenes impactantes** que se revelan al hacer scroll en ambas direcciones
- **Efecto visual inmersivo** que captura la atención
- **Experiencia responsive** en todos los dispositivos
- **Landing page profesional** que convierte visitantes en clientes
- **Animaciones bidireccionales** suaves y atractivas

**¡Tu landing page ahora tendrá un impacto visual increíble con solo 2 imágenes perfectas! 🚀**
