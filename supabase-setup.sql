-- Script de configuración para Supabase
-- Ejecutar en el SQL Editor de Supabase

-- Habilitar extensión UUID si no está habilitada
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Crear tabla de generaciones
CREATE TABLE IF NOT EXISTS generations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  prompt TEXT NOT NULL,
  image_url TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE,
  error_message TEXT
);

-- Crear índices para mejor rendimiento
CREATE INDEX IF NOT EXISTS idx_generations_user_id ON generations(user_id);
CREATE INDEX IF NOT EXISTS idx_generations_status ON generations(status);
CREATE INDEX IF NOT EXISTS idx_generations_created_at ON generations(created_at);

-- Crear política RLS (Row Level Security)
ALTER TABLE generations ENABLE ROW LEVEL SECURITY;

-- Política para que los usuarios solo vean sus propias generaciones
CREATE POLICY "Users can view own generations" ON generations
  FOR SELECT USING (auth.uid() = user_id);

-- Política para que los usuarios solo inserten sus propias generaciones
CREATE POLICY "Users can insert own generations" ON generations
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Política para que el servicio pueda actualizar cualquier generación
CREATE POLICY "Service can update all generations" ON generations
  FOR UPDATE USING (true);

-- Crear función para obtener estadísticas del usuario
CREATE OR REPLACE FUNCTION get_user_stats(user_uuid UUID)
RETURNS TABLE(
  total_generations BIGINT,
  completed_generations BIGINT,
  failed_generations BIGINT,
  pending_generations BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    COUNT(*) as total_generations,
    COUNT(*) FILTER (WHERE status = 'completed') as completed_generations,
    COUNT(*) FILTER (WHERE status = 'failed') as failed_generations,
    COUNT(*) FILTER (WHERE status = 'pending') as pending_generations
  FROM generations 
  WHERE user_id = user_uuid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Crear vista para generaciones públicas (solo completadas)
CREATE VIEW public_generations AS
SELECT 
  id,
  prompt,
  image_url,
  created_at,
  'anonymous' as user_display_name
FROM generations 
WHERE status = 'completed' 
  AND image_url IS NOT NULL
ORDER BY created_at DESC;

-- Comentarios para documentar la estructura
COMMENT ON TABLE generations IS 'Tabla para almacenar las generaciones de imágenes de los usuarios';
COMMENT ON COLUMN generations.prompt IS 'Descripción de la imagen a generar';
COMMENT ON COLUMN generations.status IS 'Estado de la generación: pending, processing, completed, failed';
COMMENT ON COLUMN generations.image_url IS 'URL de la imagen generada (cuando está completa)';
COMMENT ON COLUMN generations.error_message IS 'Mensaje de error si la generación falló';

-- Verificar la configuración
SELECT 
  table_name,
  column_name,
  data_type,
  is_nullable
FROM information_schema.columns 
WHERE table_name = 'generations'
ORDER BY ordinal_position;
