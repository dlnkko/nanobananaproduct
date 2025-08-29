'use client';

import Image from 'next/image';

interface ImageComparisonProps {
  inputImage: string;
  outputImage: string;
  title: string;
  description: string;
}

export default function ImageComparison({ inputImage, outputImage, title, description }: ImageComparisonProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        {/* Imagen de entrada */}
        <div className="space-y-3">
          <div className="text-center">
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
              Antes
            </span>
          </div>
          <div className="relative w-full h-64 bg-gray-100 rounded-lg overflow-hidden border-2 border-dashed border-gray-300">
            <Image
              src={inputImage}
              alt="Imagen original"
              fill
              className="object-contain"
            />
          </div>
          <p className="text-sm text-gray-500 text-center">Tu producto original</p>
        </div>

        {/* Flecha de transformación */}
        <div className="hidden md:flex items-center justify-center">
          <div className="text-4xl text-yellow-500 animate-pulse">→</div>
        </div>

        {/* Imagen de salida */}
        <div className="space-y-3">
          <div className="text-center">
            <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
              Después
            </span>
          </div>
          <div className="relative w-full h-64 bg-gray-100 rounded-lg overflow-hidden border-2 border-solid border-green-300">
            <Image
              src={outputImage}
              alt="Imagen transformada"
              fill
              className="object-contain"
            />
          </div>
          <p className="text-sm text-gray-500 text-center">Resultado con IA</p>
        </div>
      </div>
    </div>
  );
}
