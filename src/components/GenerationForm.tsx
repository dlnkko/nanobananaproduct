'use client';

import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { supabase } from '@/lib/supabase';

export default function GenerationForm() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!prompt.trim()) {
      setMessage('Por favor ingresa un prompt');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      // Obtener usuario actual
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        setMessage('Debes iniciar sesión para generar imágenes');
        return;
      }

      // Crear registro en la base de datos
      const generationId = uuidv4();
      const { error: dbError } = await supabase
        .from('generations')
        .insert({
          id: generationId,
          user_id: user.id,
          prompt: prompt.trim(),
          status: 'pending',
        });

      if (dbError) throw dbError;

      // Enviar a QStash para procesamiento asíncrono
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          generationId,
          prompt: prompt.trim(),
          userId: user.id,
        }),
      });

      if (!response.ok) {
        throw new Error('Error al enviar la generación');
      }

      setMessage('¡Generación iniciada! Revisa el estado en "Mis Generaciones"');
      setPrompt('');
      
    } catch (error) {
      console.error('Error:', error);
      setMessage('Error al crear la generación. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        Generar Nueva Imagen
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
            Describe la imagen que quieres generar
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ej: Un gato espacial comiendo una banana en la luna, estilo anime"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent resize-none"
            rows={4}
            maxLength={1000}
            disabled={loading}
          />
          <div className="text-sm text-gray-500 mt-1">
            {prompt.length}/1000 caracteres
          </div>
        </div>

        {message && (
          <div className={`p-3 rounded-lg text-sm ${
            message.includes('Error') 
              ? 'bg-red-100 text-red-700' 
              : 'bg-green-100 text-green-700'
          }`}>
            {message}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          className="w-full py-3 px-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-medium rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Generando...' : 'Generar Imagen'}
        </button>
      </form>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-medium text-gray-800 mb-2">💡 Consejos para mejores resultados:</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• Sé específico con los detalles y el estilo</li>
          <li>• Menciona el medio artístico (pintura, foto, digital)</li>
          <li>• Incluye colores, iluminación y composición</li>
          <li>• Usa referencias culturales o artísticas</li>
        </ul>
      </div>
    </div>
  );
}
