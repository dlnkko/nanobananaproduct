# 🍌 Nano Banana - Generador de Imágenes con IA

Aplicación web moderna para generar imágenes usando el modelo "nano-banana" de FAL AI, construida con Next.js 14, Supabase, y Upstash QStash.

## ✨ Características

- 🎨 Generación de imágenes con IA usando FAL AI
- 🔐 Autenticación con Supabase (GitHub OAuth)
- 🗄️ Base de datos PostgreSQL con Supabase
- 📱 Diseño responsive con Tailwind CSS
- ⚡ Procesamiento asíncrono con Upstash QStash
- 🎯 Validación de datos con Zod
- 🚀 Next.js 14 con App Router y TypeScript

## 🛠️ Tecnologías

- **Frontend**: Next.js 14, React 18, TypeScript
- **Estilos**: Tailwind CSS, PostCSS
- **Backend**: Next.js API Routes
- **Base de Datos**: Supabase (PostgreSQL)
- **Autenticación**: Supabase Auth
- **Cola de Trabajos**: Upstash QStash
- **IA**: FAL AI (nano-banana model)
- **Validación**: Zod
- **Utilidades**: date-fns, uuid

## 🚀 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <tu-repositorio>
   cd nanobananaapp
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp env.example .env.local
   ```

   Editar `.env.local` con tus credenciales:
   ```env
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=tu_supabase_service_role_key

   # Upstash QStash
   QSTASH_TOKEN=tu_qstash_token
   QSTASH_CURRENT_SIGNING_KEY=tu_qstash_signing_key
   QSTASH_NEXT_SIGNING_KEY=tu_qstash_next_signing_key

   # FAL AI
   FAL_API_KEY=tu_fal_api_key
   FAL_NANO_BANANA_MODEL_URL=https://fal.run/fal-ai/nano-banana

   # App
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Configurar Supabase**
   - Crear proyecto en [supabase.com](https://supabase.com)
   - Habilitar autenticación con GitHub
   - Crear tabla `generations`:

   ```sql
   CREATE TABLE generations (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
     prompt TEXT NOT NULL,
     image_url TEXT,
     status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     completed_at TIMESTAMP WITH TIME ZONE,
     error_message TEXT
   );

   CREATE INDEX idx_generations_user_id ON generations(user_id);
   CREATE INDEX idx_generations_status ON generations(status);
   CREATE INDEX idx_generations_created_at ON generations(created_at);
   ```

5. **Configurar Upstash QStash**
   - Crear cuenta en [upstash.com](https://upstash.com)
   - Crear proyecto QStash
   - Obtener token y signing keys

6. **Configurar FAL AI**
   - Crear cuenta en [fal.ai](https://fal.ai)
   - Obtener API key
   - Verificar acceso al modelo nano-banana

## 🏃‍♂️ Ejecutar

**Desarrollo:**
```bash
npm run dev
```

**Producción:**
```bash
npm run build
npm start
```

**Linting:**
```bash
npm run lint
```

**Formateo:**
```bash
npm run format
```

## 📱 Uso

1. **Iniciar sesión** con tu cuenta de GitHub
2. **Escribir un prompt** descriptivo de la imagen que quieres generar
3. **Hacer clic en "Generar Imagen"** para iniciar el proceso
4. **Esperar** a que QStash procese la generación
5. **Ver el resultado** en "Mis Generaciones"

## 🏗️ Arquitectura

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   ├── generate/      # Inicia generaciones
│   │   └── process-generation/ # Procesa con FAL AI
│   ├── auth/              # Callback de autenticación
│   ├── generations/       # Página de generaciones
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página principal
├── components/            # Componentes React
│   ├── GenerationForm.tsx # Formulario de generación
│   ├── GenerationsList.tsx # Lista de generaciones
│   └── Header.tsx         # Header con navegación
└── lib/                   # Utilidades y configuraciones
    ├── supabase.ts        # Cliente Supabase
    ├── qstash.ts          # Cliente QStash
    ├── fal.ts             # API FAL AI
    └── types.ts           # Tipos TypeScript
```

## 🔄 Flujo de Generación

1. **Usuario** envía prompt desde el formulario
2. **API /generate** valida datos y programa trabajo en QStash
3. **QStash** envía request a `/api/process-generation`
4. **API process-generation** verifica firma y llama a FAL AI
5. **FAL AI** genera imagen y retorna URL
6. **Base de datos** se actualiza con resultado
7. **Usuario** ve imagen generada en la interfaz

## 🎨 Personalización

- **Colores**: Editar `tailwind.config.ts`
- **Componentes**: Modificar archivos en `src/components/`
- **Estilos**: Actualizar `src/app/globals.css`
- **Validaciones**: Ajustar esquemas en `src/lib/types.ts`

## 🚀 Despliegue

**Vercel (Recomendado):**
1. Conectar repositorio a Vercel
2. Configurar variables de entorno
3. Desplegar automáticamente

**Otros:**
- Netlify
- Railway
- DigitalOcean App Platform

## 🤝 Contribuir

1. Fork el proyecto
2. Crear rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 🆘 Soporte

- 📧 Email: [tu-email@ejemplo.com]
- 🐛 Issues: [GitHub Issues]
- 📖 Documentación: [Wiki del proyecto]

---

**¡Disfruta generando imágenes increíbles con Nano Banana! 🍌✨**
