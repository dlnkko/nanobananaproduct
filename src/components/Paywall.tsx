'use client';

import { useState } from 'react';
// Icono de check simple sin dependencias externas
const CheckIcon = () => (
  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  buttonText: string;
  buttonVariant: 'primary' | 'secondary';
}

const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$9',
    period: 'mes',
    description: 'Perfecto para comenzar con la IA',
    features: [
      '10 generaciones por mes',
      'Subida de imágenes básica',
      'Estilos estándar',
      'Soporte por email',
      'Acceso a templates básicos'
    ],
    buttonText: 'Comenzar Gratis',
    buttonVariant: 'secondary'
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$29',
    period: 'mes',
    description: 'Para profesionales y negocios',
    features: [
      '100 generaciones por mes',
      'Subida de imágenes ilimitada',
      'Todos los estilos disponibles',
      'Soporte prioritario',
      'Templates premium',
      'Exportación en alta calidad',
      'API access básico'
    ],
    popular: true,
    buttonText: 'Comenzar Pro',
    buttonVariant: 'primary'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: '$99',
    period: 'mes',
    description: 'Para equipos y empresas grandes',
    features: [
      'Generaciones ilimitadas',
      'Subida de imágenes ilimitada',
      'Todos los estilos y features',
      'Soporte 24/7',
      'Templates personalizados',
      'Exportación en máxima calidad',
      'API access completo',
      'Integración con herramientas',
      'Dashboard de equipo',
      'Analytics avanzados'
    ],
    buttonText: 'Contactar Ventas',
    buttonVariant: 'secondary'
  }
];

interface PaywallProps {
  onPlanSelected: (planId: string) => void;
  onClose: () => void;
}

export default function Paywall({ onPlanSelected, onClose }: PaywallProps) {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
    onPlanSelected(planId);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-8 border-b border-gray-200">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Elige tu plan y comienza a crear
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Desbloquea todo el potencial de la IA para transformar tus productos en contenido increíble
            </p>
          </div>
          
          {/* Botón de cerrar */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Planes de precios */}
        <div className="p-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {pricingPlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-xl border-2 p-6 transition-all ${
                  plan.popular
                    ? 'border-yellow-400 bg-yellow-50 scale-105'
                    : 'border-gray-200 hover:border-yellow-300 hover:scale-105'
                }`}
              >
                {/* Badge popular */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-yellow-400 text-yellow-900 px-4 py-1 rounded-full text-sm font-semibold">
                      Más Popular
                    </span>
                  </div>
                )}

                {/* Header del plan */}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600">/{plan.period}</span>
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </div>

                {/* Lista de features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                                      <li key={index} className="flex items-start">
                    <CheckIcon />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                  ))}
                </ul>

                {/* Botón de acción */}
                <button
                  onClick={() => handlePlanSelect(plan.id)}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
                    plan.buttonVariant === 'primary'
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white hover:from-yellow-500 hover:to-orange-600 shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>

          {/* Información adicional */}
          <div className="mt-12 text-center">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                ¿Tienes preguntas sobre los planes?
              </h3>
              <p className="text-gray-600 mb-4">
                Nuestro equipo está aquí para ayudarte a elegir el plan perfecto para tus necesidades
              </p>
              <button className="text-yellow-600 hover:text-yellow-700 font-medium">
                Contactar soporte →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
