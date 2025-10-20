import { NextRequest, NextResponse } from 'next/server';

const ELEVENLABS_API_BASE = 'https://api.elevenlabs.io';

export async function GET(req: NextRequest) {
  const key = req.headers.get('x-elevenlabs-key');
  
  if (!key) {
    return NextResponse.json(
      { error: 'Missing API key' },
      { status: 401 }
    );
  }

  try {
    const response = await fetch(`${ELEVENLABS_API_BASE}/v1/voices`, {
      headers: {
        'xi-api-key': key,
      },
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => 'Unknown error');
      return NextResponse.json(
        { error: errorText || 'Failed to fetch voices' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching voices:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

