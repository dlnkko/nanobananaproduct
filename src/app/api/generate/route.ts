import { NextRequest, NextResponse } from 'next/server';
import { qstash } from '@/lib/qstash';
import { GenerationRequestSchema } from '@/lib/types';
import { createServiceClient } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validar el request
    const validatedData = GenerationRequestSchema.parse(body);
    
    // Programar el trabajo en QStash
    const response = await qstash.publishJSON({
      url: `${process.env.NEXT_PUBLIC_APP_URL}/api/process-generation`,
      body: validatedData,
      options: {
        retries: 3,
        delay: 0, // Procesar inmediatamente
      },
    });

    // Actualizar el estado en la base de datos
    const supabase = createServiceClient();
    await supabase
      .from('generations')
      .update({ status: 'processing' })
      .eq('id', validatedData.userId);

    return NextResponse.json({ 
      success: true, 
      message: 'Generación programada exitosamente',
      qstashId: response.messageId 
    });

  } catch (error) {
    console.error('Error en /api/generate:', error);
    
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
