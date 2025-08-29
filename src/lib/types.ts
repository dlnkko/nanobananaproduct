import { z } from 'zod';

// Esquemas de validación
export const GenerationRequestSchema = z.object({
  prompt: z.string().min(1).max(1000),
  userId: z.string().uuid(),
});

export const GenerationResponseSchema = z.object({
  id: z.string().uuid(),
  prompt: z.string(),
  imageUrl: z.string().url(),
  status: z.enum(['pending', 'processing', 'completed', 'failed']),
  createdAt: z.string().datetime(),
  completedAt: z.string().datetime().optional(),
});

export const ProductImageUploadSchema = z.object({
  filePath: z.string(),
  fileName: z.string(),
  fileSize: z.number(),
  mimeType: z.string(),
  userId: z.string().uuid(),
});

export const ImageVariationSchema = z.object({
  sourceImageId: z.string().uuid(),
  prompt: z.string().min(1).max(1000),
  style: z.string(),
  userId: z.string().uuid(),
});

export type GenerationRequest = z.infer<typeof GenerationRequestSchema>;
export type GenerationResponse = z.infer<typeof GenerationResponseSchema>;
export type ProductImageUpload = z.infer<typeof ProductImageUploadSchema>;
export type ImageVariation = z.infer<typeof ImageVariationSchema>;

// Tipos de usuario
export interface User {
  id: string;
  email: string;
  created_at: string;
}

// Tipos de generación
export interface Generation {
  id: string;
  user_id: string;
  prompt: string;
  image_url: string | null;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  created_at: string;
  completed_at: string | null;
  error_message?: string;
}

// Tipos de imagen de producto
export interface ProductImage {
  id: string;
  user_id: string;
  file_path: string;
  file_name: string;
  file_size: number;
  mime_type: string;
  status: 'uploaded' | 'processing' | 'completed' | 'failed';
  created_at: string;
  updated_at: string;
  public_url: string;
}

// Tipos de variación de imagen
export interface ImageVariationResult {
  id: string;
  source_image_id: string;
  user_id: string;
  prompt: string;
  style: string;
  generated_image_url: string | null;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  created_at: string;
  completed_at: string | null;
  error_message?: string;
}

// Opciones de edición
export interface EditOption {
  id: string;
  name: string;
  description: string;
  prompt: string;
  icon: string;
  category: 'background' | 'style' | 'lighting' | 'composition' | 'mockup' | 'social';
}
