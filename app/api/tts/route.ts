import { NextRequest, NextResponse } from 'next/server';

const ELEVENLABS_API_BASE = 'https://api.elevenlabs.io';

export async function POST(req: NextRequest) {
  const key = req.headers.get('x-elevenlabs-key');
  
  if (!key) {
    return NextResponse.json(
      { error: 'Missing API key' },
      { status: 401 }
    );
  }

  let body;
  try {
    body = await req.json();
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid JSON body' },
      { status: 400 }
    );
  }

  const { voiceId, text, options } = body;

  if (!voiceId || !text) {
    return NextResponse.json(
      { error: 'voiceId and text are required' },
      { status: 400 }
    );
  }

  try {
    // Build the request body for ElevenLabs
    const elevenLabsBody: any = { text };
    
    if (options) {
      if (options.modelId) {
        elevenLabsBody.model_id = options.modelId;
      }
      
      const voiceSettings: any = {};
      let hasVoiceSettings = false;
      
      if (options.stability !== undefined) {
        voiceSettings.stability = options.stability;
        hasVoiceSettings = true;
      }
      
      if (options.similarityBoost !== undefined) {
        voiceSettings.similarity_boost = options.similarityBoost;
        hasVoiceSettings = true;
      }
      
      if (options.style !== undefined) {
        voiceSettings.style = options.style;
        hasVoiceSettings = true;
      }
      
      if (options.useSpeakerBoost !== undefined) {
        voiceSettings.use_speaker_boost = options.useSpeakerBoost;
        hasVoiceSettings = true;
      }
      
      if (hasVoiceSettings) {
        elevenLabsBody.voice_settings = voiceSettings;
      }
    }

    const upstream = await fetch(
      `${ELEVENLABS_API_BASE}/v1/text-to-speech/${voiceId}`,
      {
        method: 'POST',
        headers: {
          'xi-api-key': key,
          'Content-Type': 'application/json',
          'Accept': 'audio/mpeg',
        },
        body: JSON.stringify(elevenLabsBody),
      }
    );

    if (!upstream.ok) {
      const errorText = await upstream.text().catch(() => 'Unknown error');
      return new NextResponse(errorText || 'Upstream error', {
        status: upstream.status,
      });
    }

    // Stream the audio response back to the client
    return new NextResponse(upstream.body, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
      },
    });
  } catch (error) {
    console.error('Error generating speech:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

