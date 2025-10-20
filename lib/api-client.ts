/**
 * Generic API client helper
 */
export async function apiRequest<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(path, init);
  
  if (!res.ok) {
    const msg = await res.text().catch(() => res.statusText);
    throw new Error(msg || `Request failed: ${res.status}`);
  }
  
  const contentType = res.headers.get('content-type');
  
  if (contentType?.includes('application/json')) {
    return (await res.json()) as T;
  }
  
  // Return blob for audio/other binary content
  return (await res.blob()) as unknown as T;
}

/**
 * Fetch voices from our proxy API
 */
export async function fetchVoices(apiKey: string) {
  return apiRequest<{ voices: any[] }>('/api/voices', {
    headers: { 'x-elevenlabs-key': apiKey },
  });
}

/**
 * Synthesize text to speech
 */
export async function synthesize(
  voiceId: string,
  text: string,
  options: any,
  apiKey: string
): Promise<Blob> {
  const res = await fetch('/api/tts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-elevenlabs-key': apiKey,
    },
    body: JSON.stringify({ voiceId, text, options }),
  });
  
  if (!res.ok) {
    const msg = await res.text().catch(() => res.statusText);
    throw new Error(msg || `Synthesis failed: ${res.status}`);
  }
  
  return await res.blob();
}

