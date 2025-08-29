'use client';

import { useState } from 'react';
import Image from 'next/image';
import { v4 as uuidv4 } from 'uuid';

interface ImageEditorProps {
  sourceImageUrl: string;
  sourceImageId: string;
  onVariationGenerated: (variationUrl: string, variationId: string) => void;
}

interface EditOption {
  id: string;
  name: string;
  description: string;
  prompt: string;
  icon: string;
}

const editOptions: EditOption[] = [
  {
    id: 'background',
    name: 'Cambiar Fondo',
    description: 'Coloca tu producto en diferentes entornos',
    prompt: 'Producto en fondo profesional, iluminación de estudio, alta calidad',
    icon: '🏞️'
  },
  {
    id: 'style',
    name: 'Cambiar Estilo',
    description: 'Aplica diferentes estilos artísticos',
    prompt: 'Producto en estilo minimalista, diseño moderno, composición elegante',
    icon: '🎨'
  },
  {
    id: 'lighting',
    name: 'Ajustar Iluminación',
    description: 'Modifica la iluminación y sombras',
    prompt: 'Producto con iluminación dramática, sombras suaves, resaltado profesional',
    icon: '💡'
  },
  {
    id: 'composition',
    name: 'Mejorar Composición',
    description: 'Optimiza la disposición y ángulos',
    prompt: 'Producto desde ángulo 3/4, composición equilibrada, perspectiva profesional',
    icon: '📐'
  },
  {
    id: 'mockup',
    name: 'Crear Mockup',
    description: 'Genera presentaciones realistas',
    prompt: 'Producto en mockup realista, contexto de uso, presentación profesional',
    icon: '📱'
  },
  {
    id: 'social',
    name: 'Contenido Social',
    description: 'Optimiza para redes sociales',
    prompt: 'Producto para Instagram, formato cuadrado, estilo trending, hashtags visuales',
    icon: '📱'
  }
];

export default function ImageEditor({ sourceImageUrl, sourceImageId, onVariationGenerated }: ImageEditorProps) {
  const [selectedOption, setSelectedOption] = useState<EditOption | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [generatedVariations, setGeneratedVariations] = useState<Array<{
    id: string;
    url: string;
    prompt: string;
    timestamp: string;
  }>>([]);

  const handleGenerateVariation = async () => {
    if (!selectedOption) return;

    const prompt = customPrompt.trim() || selectedOption.prompt;
    setGenerating(true);

    try {
      // Aquí se integraría con la API de FAL AI para generar la variación
      // Por ahora simulamos la generación
      await new Promise(resolve => setTimeout(resolve, 3000));

      const variationId = uuidv4();
      const variationUrl = sourceImageUrl; // En producción, sería la URL de la imagen generada
      
      const newVariation = {
        id: variationId,
        url: variationUrl,
        prompt,
        timestamp: new Date().toISOString()
      };

      setGeneratedVariations(prev => [newVariation, ...prev]);
      onVariationGenerated(variationUrl, variationId);

      // Limpiar formulario
      setSelectedOption(null);
      setCustomPrompt('');

    } catch (error) {
      console.error('Error generating variation:', error);
      alert('Error al generar la variación. Intenta de nuevo.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Editar y Generar Variaciones
      </h2>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Imagen original */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-800">Imagen Original</h3>
          <div className="relative w-full h-64 bg-gray-100 rounded-lg overflow-hidden">
            <Image
              src={sourceImageUrl}
              alt="Producto original"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Opciones de edición */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-800">Opciones de Edición</h3>
          
          {/* Grid de opciones */}
          <div className="grid grid-cols-2 gap-3">
            {editOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setSelectedOption(option)}
                className={`p-3 text-left rounded-lg border transition-all ${
                  selectedOption?.id === option.id
                    ? 'border-yellow-400 bg-yellow-50'
                    : 'border-gray-200 hover:border-yellow-300 hover:bg-yellow-25'
                }`}
              >
                <div className="text-2xl mb-2">{option.icon}</div>
                <div className="text-sm font-medium text-gray-800">{option.name}</div>
                <div className="text-xs text-gray-600">{option.description}</div>
              </button>
            ))}
          </div>

          {/* Prompt personalizado */}
          {selectedOption && (
            <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prompt personalizado
                </label>
                <textarea
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder={selectedOption.prompt}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent resize-none"
                  rows={3}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Deja vacío para usar el prompt predeterminado
                </p>
              </div>

              <button
                onClick={handleGenerateVariation}
                disabled={generating}
                className="w-full py-2 px-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-medium rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all disabled:opacity-50"
              >
                {generating ? 'Generando...' : `Generar ${selectedOption.name}`}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Variaciones generadas */}
      {generatedVariations.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-medium text-gray-800 mb-4">
            Variaciones Generadas
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {generatedVariations.map((variation) => (
              <div key={variation.id} className="space-y-2">
                <div className="relative w-full h-32 bg-gray-100 rounded-lg overflow-hidden">
                  <Image
                    src={variation.url}
                    alt="Variación generada"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-xs text-gray-600 truncate">
                  {variation.prompt}
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(variation.timestamp).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Información adicional */}
      <div className="mt-6 p-4 bg-green-50 rounded-lg">
        <h3 className="font-medium text-green-800 mb-2">✨ Consejos para mejores resultados:</h3>
        <ul className="text-sm text-green-700 space-y-1">
          <li>• Sé específico sobre el estilo y ambiente que quieres</li>
          <li>• Menciona colores, iluminación y composición</li>
          <li>• Usa referencias de marcas o estilos conocidos</li>
          <li>• Experimenta con diferentes prompts para encontrar tu estilo</li>
        </ul>
      </div>
    </div>
  );
}
