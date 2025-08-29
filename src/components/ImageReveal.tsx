'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface ImageRevealProps {
  images: Array<{
    id: string;
    src: string;
    alt: string;
    title: string;
    description: string;
  }>;
}

export default function ImageReveal({ images }: ImageRevealProps) {
  const [visibleImages, setVisibleImages] = useState<Set<string>>(new Set());
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const imageId = entry.target.getAttribute('data-image-id');
          if (!imageId) return;

          if (entry.isIntersecting) {
            // Imagen visible - agregar a visibles
            setVisibleImages(prev => new Set([...prev, imageId]));
          } else {
            // Imagen no visible - remover de visibles
            setVisibleImages(prev => {
              const newSet = new Set(prev);
              newSet.delete(imageId);
              return newSet;
            });
          }
        });
      },
      {
        threshold: 0.5, // Se activa cuando el 50% de la imagen es visible
        rootMargin: '-100px 0px -100px 0px' // Margen para mejor control
      }
    );

    imageRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="space-y-32 py-16">
      {images.map((image, index) => (
        <div
          key={image.id}
          ref={(el) => { imageRefs.current[index] = el; }}
          data-image-id={image.id}
          className={`relative w-3/4 mx-auto h-screen transition-all duration-1000 ease-out ${
            visibleImages.has(image.id)
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-16 scale-95'
          }`}
        >
          {/* Contenedor de la imagen */}
          <div className="relative w-full h-full bg-gray-900 rounded-3xl overflow-hidden shadow-2xl">
            {/* Imagen de fondo */}
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover transition-transform duration-1000 hover:scale-105"
              priority={index < 2} // Prioridad para ambas imágenes
            />
            
            {/* Overlay con gradiente */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            {/* Contenido sobre la imagen */}
            <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                  {image.title}
                </h2>
                <p className="text-xl md:text-2xl text-gray-200 max-w-2xl leading-relaxed">
                  {image.description}
                </p>
              </div>
            </div>

            {/* Indicador de scroll */}
            <div className="absolute top-8 right-8">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm font-medium">
                {index + 1} de {images.length}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
