export interface FalResponse {
  images: Array<{
    url: string;
    width: number;
    height: number;
  }>;
}

export const generateWithFal = async (prompt: string): Promise<FalResponse> => {
  const response = await fetch(process.env.FAL_NANO_BANANA_MODEL_URL!, {
    method: 'POST',
    headers: {
      'Authorization': `Key ${process.env.FAL_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt,
      image_size: '1024x1024',
      num_images: 1,
    }),
  });

  if (!response.ok) {
    throw new Error(`FAL API error: ${response.statusText}`);
  }

  return response.json();
};
