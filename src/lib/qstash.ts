import { Client } from '@upstash/qstash';
import { createHmac } from 'crypto';

export const qstash = new Client({
  token: process.env.QSTASH_TOKEN!,
});

export const verifySignature = async (request: Request) => {
  const signature = request.headers.get('upstash-signature');
  const timestamp = request.headers.get('upstash-timestamp');
  
  if (!signature || !timestamp) {
    throw new Error('Missing signature or timestamp');
  }

  const currentSigningKey = process.env.QSTASH_CURRENT_SIGNING_KEY!;
  const nextSigningKey = process.env.QSTASH_NEXT_SIGNING_KEY!;

  try {
    // Verificar la firma usando el método correcto
    const body = await request.text();
    
    // Crear el payload para verificar
    const payload = `${timestamp}.${body}`;
    
    // Verificar con la clave actual
    const expectedSignature = createHmac('sha256', currentSigningKey)
      .update(payload)
      .digest('hex');
    
    if (signature === expectedSignature) {
      return true;
    }
    
    // Verificar con la clave siguiente si la actual falla
    const expectedSignatureNext = createHmac('sha256', nextSigningKey)
      .update(payload)
      .digest('hex');
    
    if (signature === expectedSignatureNext) {
      return true;
    }
    
    return false;
  } catch (error) {
    console.error('Signature verification failed:', error);
    return false;
  }
};

