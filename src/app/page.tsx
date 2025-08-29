'use client';

import { useState } from 'react';
import { Suspense } from 'react';
import GenerationForm from '@/components/GenerationForm';
import GenerationsList from '@/components/GenerationsList';
import ImageUpload from '@/components/ImageUpload';
import ImageEditor from '@/components/ImageEditor';
import ImageComparison from '@/components/ImageComparison';
import Paywall from '@/components/Paywall';
import Header from '@/components/Header';
import { landingPageComparisons } from '@/config/comparison-images';

interface UploadedImage {
  url: string;
  id: string;
}

export default function HomePage() {
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
  const [activeTab, setActiveTab] = useState<'upload' | 'edit' | 'generate'>('upload');
  const [showPaywall, setShowPaywall] = useState(false);

  const handleImageUploaded = (imageUrl: string, imageId: string) => {
    setUploadedImage({ url: imageUrl, id: imageId });
    setActiveTab('edit');
  };

  const handleVariationGenerated = (variationUrl: string, variationId: string) => {
    // Aquí podrías guardar la variación en la base de datos
    console.log('Variación generada:', { variationUrl, variationId });
  };

  const handlePlanSelected = (planId: string) => {
    console.log('Plan seleccionado:', planId);
    // Aquí implementarías la lógica de suscripción
    setShowPaywall(false);
    // Redirigir al usuario a la funcionalidad principal
    setActiveTab('upload');
  };

  const tabs = [
    { id: 'upload', name: 'Subir Producto', icon: '📸' },
    { id: 'edit', name: 'Editar Imagen', icon: '🎨', disabled: !uploadedImage },
    { id: 'generate', name: 'Generar desde Texto', icon: '✨' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              Your products are meant to be everywhere. <br /> Literally.
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Upload your product and watch the magic happen.
            </p>
          </div>

          {/* Sección de comparativas de imágenes */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Mira la magia en acción
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Sube tu producto y obtén resultados increíbles en segundos. 
                Nuestra IA transforma tus imágenes básicas en contenido profesional.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {landingPageComparisons.map((comparison, index) => (
                <ImageComparison
                  key={index}
                  inputImage={comparison.inputImage}
                  outputImage={comparison.outputImage}
                  title={comparison.title}
                  description={comparison.description}
                />
              ))}
            </div>
          </div>

          {/* Sección de características */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                ¿Por qué elegir Nano Banana?
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-6xl mb-4">⚡</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Rápido y Eficiente</h3>
                <p className="text-gray-600">
                  Genera variaciones de tu producto en segundos, no en horas
                </p>
              </div>
              <div className="text-center">
                <div className="text-6xl mb-4">🎨</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Estilos Ilimitados</h3>
                <p className="text-gray-600">
                  Desde minimalista hasta extravagante, encuentra tu estilo perfecto
                </p>
              </div>
              <div className="text-center">
                <div className="text-6xl mb-4">🚀</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Escalable</h3>
                <p className="text-gray-600">
                  Perfecto para individuos, equipos y empresas de cualquier tamaño
                </p>
              </div>
            </div>
          </div>

          {/* Botón CTA principal */}
          <div className="text-center mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                ¿Listo para transformar tus productos?
              </h2>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Únete a miles de creadores que ya están usando Nano Banana para llevar su contenido al siguiente nivel
              </p>
              <button
                onClick={() => setShowPaywall(true)}
                className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all text-lg shadow-lg"
              >
                Comenzar Ahora
              </button>
            </div>
          </div>

          {/* Tabs de navegación (solo visibles después del login) */}
          {uploadedImage && (
            <div className="flex justify-center mb-8">
              <div className="bg-white rounded-lg p-1 shadow-lg">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    disabled={tab.disabled}
                    className={`px-6 py-3 rounded-md font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg'
                        : tab.disabled
                        ? 'text-gray-400 cursor-not-allowed'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <span className="mr-2">{tab.icon}</span>
                    {tab.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Contenido de las tabs */}
          {uploadedImage && (
            <div className="space-y-8">
              {activeTab === 'upload' && (
                <div className="max-w-2xl mx-auto">
                  <ImageUpload onImageUploaded={handleImageUploaded} />
                </div>
              )}

              {activeTab === 'edit' && uploadedImage && (
                <div>
                  <ImageEditor
                    sourceImageUrl={uploadedImage.url}
                    sourceImageId={uploadedImage.id}
                    onVariationGenerated={handleVariationGenerated}
                  />
                </div>
              )}

              {activeTab === 'generate' && (
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <GenerationForm />
                  </div>
                  
                  <div className="space-y-6">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                      Generaciones Recientes
                    </h2>
                    <Suspense fallback={<div className="text-gray-500">Cargando...</div>}>
                      <GenerationsList />
                    </Suspense>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Paywall */}
      {showPaywall && (
        <Paywall
          onPlanSelected={handlePlanSelected}
          onClose={() => setShowPaywall(false)}
        />
      )}
    </div>
  );
}
