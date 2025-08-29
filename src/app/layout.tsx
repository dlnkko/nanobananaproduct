import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Nano Banana - Generador de Imágenes con IA',
  description: 'Genera imágenes increíbles usando el modelo nano-banana de FAL AI. Aplicación web moderna con Next.js, Supabase y Upstash QStash.',
  keywords: 'IA, generación de imágenes, FAL AI, nano-banana, Next.js, Supabase',
  authors: [{ name: 'Nano Banana Team' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
