import { NextRequest, NextResponse } from 'next/server';
import { verifySignature } from '@/lib/qstash';
import { generateWithFal } from '@/lib/fal';
import { createServiceClient } from '@/lib/supabase';
import { GenerationRequestSchema } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    // Verificar la firma de QStash
    const isValid = await verifySignature(request);
    if (!isValid) {
      return NextResponse.json(
        { error: 'Firma inválida' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validatedData = GenerationRequestSchema.parse(body);
    
    const supabase = createServiceClient();
    
    try {
      // Generar imagen con FAL AI
      const falResponse = await generateWithFal(validatedData.prompt);
      
      if (!falResponse.images || falResponse.images.length === 0) {
        throw new Error('No se generó ninguna imagen');
      }
      
      const imageUrl = falResponse.images[0].url;
      
      // Actualizar la base de datos con la imagen generada
      await supabase
        .from('generations')
        .update({
          image_url: imageUrl,
          status: 'completed',
          completed_at: new Date().toISOString(),
        })
        .eq('id', validatedData.userId);
        
      return NextResponse.json({ 
        success: true, 
        imageUrl,
        message: 'Imagen generada exitosamente' 
      });
      
    } catch (falError) {
      console.error('Error en FAL AI:', falError);
      
      // Actualizar estado a fallido
      await supabase
        .from('generations')
        .update({
          status: 'failed',
          error_message: falError instanceof Error ? falError.message : 'Error desconocido',
          completed_at: new Date().toISOString(),
        })
        .eq('id', validatedData.userId);
      
      throw falError;
    }
    
  } catch (error) {
    console.error('Error en /api/process-generation:', error);
    
    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
