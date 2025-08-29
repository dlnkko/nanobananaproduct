import { Suspense } from 'react';
import GenerationsList from '@/components/GenerationsList';
import Header from '@/components/Header';

export default function GenerationsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              Mis Generaciones
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Revisa todas las imágenes que has generado con IA
            </p>
          </div>

          <Suspense fallback={
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <div className="animate-spin w-8 h-8 border-4 border-yellow-400 border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-gray-500">Cargando generaciones...</p>
            </div>
          }>
            <GenerationsList />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
