-- Script de configuración extendido para Supabase
-- Incluye tablas para imágenes de productos y variaciones
-- Ejecutar en el SQL Editor de Supabase

-- Habilitar extensión UUID si no está habilitada
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ========================================
-- TABLA: generations (generaciones desde texto)
-- ========================================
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

-- ========================================
-- TABLA: product_images (imágenes de productos subidas)
-- ========================================
CREATE TABLE IF NOT EXISTS product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  file_path TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_size BIGINT NOT NULL,
  mime_type TEXT NOT NULL,
  status TEXT DEFAULT 'uploaded' CHECK (status IN ('uploaded', 'processing', 'completed', 'failed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  public_url TEXT,
  metadata JSONB DEFAULT '{}'::jsonb
);

-- ========================================
-- TABLA: image_variations (variaciones generadas de imágenes)
-- ========================================
CREATE TABLE IF NOT EXISTS image_variations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_image_id UUID REFERENCES product_images(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  prompt TEXT NOT NULL,
  style TEXT NOT NULL,
  generated_image_url TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE,
  error_message TEXT,
  metadata JSONB DEFAULT '{}'::jsonb
);

-- ========================================
-- ÍNDICES para mejor rendimiento
-- ========================================
CREATE INDEX IF NOT EXISTS idx_generations_user_id ON generations(user_id);
CREATE INDEX IF NOT EXISTS idx_generations_status ON generations(status);
CREATE INDEX IF NOT EXISTS idx_generations_created_at ON generations(created_at);

CREATE INDEX IF NOT EXISTS idx_product_images_user_id ON product_images(user_id);
CREATE INDEX IF NOT EXISTS idx_product_images_status ON product_images(status);
CREATE INDEX IF NOT EXISTS idx_product_images_created_at ON product_images(created_at);

CREATE INDEX IF NOT EXISTS idx_image_variations_source_image_id ON image_variations(source_image_id);
CREATE INDEX IF NOT EXISTS idx_image_variations_user_id ON image_variations(user_id);
CREATE INDEX IF NOT EXISTS idx_image_variations_status ON image_variations(status);
CREATE INDEX IF NOT EXISTS idx_image_variations_created_at ON image_variations(created_at);

-- ========================================
-- POLÍTICAS RLS (Row Level Security)
-- ========================================
ALTER TABLE generations ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE image_variations ENABLE ROW LEVEL SECURITY;

-- Políticas para generations
CREATE POLICY "Users can view own generations" ON generations
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own generations" ON generations
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Service can update all generations" ON generations
  FOR UPDATE USING (true);

-- Políticas para product_images
CREATE POLICY "Users can view own product images" ON product_images
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own product images" ON product_images
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own product images" ON product_images
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Service can update all product images" ON product_images
  FOR UPDATE USING (true);

-- Políticas para image_variations
CREATE POLICY "Users can view own image variations" ON image_variations
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own image variations" ON image_variations
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Service can update all image variations" ON image_variations
  FOR UPDATE USING (true);

-- ========================================
-- FUNCIONES útiles
-- ========================================
-- Función para obtener estadísticas del usuario
CREATE OR REPLACE FUNCTION get_user_stats(user_uuid UUID)
RETURNS TABLE(
  total_generations BIGINT,
  completed_generations BIGINT,
  total_product_images BIGINT,
  total_variations BIGINT,
  completed_variations BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    (SELECT COUNT(*) FROM generations WHERE user_id = user_uuid) as total_generations,
    (SELECT COUNT(*) FROM generations WHERE user_id = user_uuid AND status = 'completed') as completed_generations,
    (SELECT COUNT(*) FROM product_images WHERE user_id = user_uuid) as total_product_images,
    (SELECT COUNT(*) FROM image_variations WHERE user_id = user_uuid) as total_variations,
    (SELECT COUNT(*) FROM image_variations WHERE user_id = user_uuid AND status = 'completed') as completed_variations;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Función para obtener historial completo de un usuario
CREATE OR REPLACE FUNCTION get_user_history(user_uuid UUID, limit_count INTEGER DEFAULT 50)
RETURNS TABLE(
  id UUID,
  type TEXT,
  title TEXT,
  description TEXT,
  status TEXT,
  created_at TIMESTAMP WITH TIME ZONE,
  image_url TEXT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    g.id,
    'generation'::TEXT as type,
    g.prompt as title,
    'Generación desde texto' as description,
    g.status,
    g.created_at,
    g.image_url as image_url
  FROM generations g
  WHERE g.user_id = user_uuid
  
  UNION ALL
  
  SELECT 
    pi.id,
    'product_image'::TEXT as type,
    pi.file_name as title,
    'Imagen de producto subida' as description,
    pi.status,
    pi.created_at,
    pi.public_url as image_url
  FROM product_images pi
  WHERE pi.user_id = user_uuid
  
  UNION ALL
  
  SELECT 
    iv.id,
    'variation'::TEXT as type,
    iv.prompt as title,
    'Variación generada' as description,
    iv.status,
    iv.created_at,
    iv.generated_image_url as image_url
  FROM image_variations iv
  WHERE iv.user_id = user_uuid
  
  ORDER BY created_at DESC
  LIMIT limit_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ========================================
-- VISTAS útiles
-- ========================================
-- Vista para generaciones públicas (solo completadas)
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

-- Vista para variaciones públicas
CREATE VIEW public_variations AS
SELECT 
  iv.id,
  iv.prompt,
  iv.style,
  iv.generated_image_url,
  iv.created_at,
  pi.file_name as source_product_name,
  'anonymous' as user_display_name
FROM image_variations iv
JOIN product_images pi ON iv.source_image_id = pi.id
WHERE iv.status = 'completed' 
  AND iv.generated_image_url IS NOT NULL
ORDER BY iv.created_at DESC;

-- ========================================
-- TRIGGERS para actualizar timestamps
-- ========================================
-- Trigger para actualizar updated_at en product_images
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_product_images_updated_at 
  BEFORE UPDATE ON product_images 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ========================================
-- COMENTARIOS para documentar la estructura
-- ========================================
COMMENT ON TABLE generations IS 'Tabla para almacenar las generaciones de imágenes desde texto';
COMMENT ON TABLE product_images IS 'Tabla para almacenar las imágenes de productos subidas por los usuarios';
COMMENT ON TABLE image_variations IS 'Tabla para almacenar las variaciones generadas de imágenes de productos';

COMMENT ON COLUMN generations.prompt IS 'Descripción de la imagen a generar';
COMMENT ON COLUMN generations.status IS 'Estado de la generación: pending, processing, completed, failed';
COMMENT ON COLUMN generations.image_url IS 'URL de la imagen generada (cuando está completa)';
COMMENT ON COLUMN generations.error_message IS 'Mensaje de error si la generación falló';

COMMENT ON COLUMN product_images.file_path IS 'Ruta del archivo en el storage';
COMMENT ON COLUMN product_images.file_name IS 'Nombre original del archivo';
COMMENT ON COLUMN product_images.file_size IS 'Tamaño del archivo en bytes';
COMMENT ON COLUMN product_images.mime_type IS 'Tipo MIME del archivo';
COMMENT ON COLUMN product_images.status IS 'Estado del procesamiento de la imagen';
COMMENT ON COLUMN product_images.public_url IS 'URL pública de la imagen';
COMMENT ON COLUMN product_images.metadata IS 'Metadatos adicionales de la imagen (JSON)';

COMMENT ON COLUMN image_variations.source_image_id IS 'ID de la imagen de producto original';
COMMENT ON COLUMN image_variations.prompt IS 'Prompt usado para generar la variación';
COMMENT ON COLUMN image_variations.style IS 'Estilo o tipo de variación aplicado';
COMMENT ON COLUMN image_variations.generated_image_url IS 'URL de la imagen variación generada';
COMMENT ON COLUMN image_variations.status IS 'Estado de la generación de la variación';
COMMENT ON COLUMN image_variations.metadata IS 'Metadatos adicionales de la variación (JSON)';

-- ========================================
-- VERIFICAR la configuración
-- ========================================
SELECT 
  table_name,
  column_name,
  data_type,
  is_nullable
FROM information_schema.columns 
WHERE table_name IN ('generations', 'product_images', 'image_variations')
ORDER BY table_name, ordinal_position;
