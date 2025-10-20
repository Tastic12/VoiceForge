# VoiceForge

**VoiceForge** is a production-ready web application that integrates with the ElevenLabs Text-to-Speech API to preview voices and generate professional voiceovers from text.

![VoiceForge](https://img.shields.io/badge/Next.js-14-black?style=flat&logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat&logo=typescript) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=flat&logo=tailwind-css)

## Features

### Core Features

- **API Key Management**
  - Secure local storage of your ElevenLabs API key
  - Optional "Remember me" functionality using localStorage
  - Change or clear your key at any time
  - Never logged or exposed to the browser

- **Voice Catalog**
  - Browse all available voices from your ElevenLabs account
  - Search and filter by name, category, and tags
  - Preview any voice with a sample generation
  - Visual indicators for voice categories and labels

- **Script Editor**
  - Large textarea with character counter
  - Preset templates (Narration, Promo, Tutorial)
  - Adjustable voice settings (Stability and Clarity sliders)
  - Real-time character count with validation

- **Generate Voiceover**
  - One-click generation from text to speech
  - Inline audio player for immediate playback
  - Download generated audio with smart filenames
  - Session history (last 5 generations)

- **Key Management**
  - Top-right status indicator (green dot when active)
  - "Change API key" and "Forget key" options
  - Automatic prompt on first load if no key is set

### Additional Features

- **Session History**: View and replay your last 5 generated voiceovers
- **Text Length Protection**: Friendly warnings for very long text
- **Error Handling**: Human-readable error messages with actionable feedback
- **Responsive Design**: Works beautifully on desktop and mobile devices
- **Keyboard Accessible**: Full keyboard navigation support

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React hooks + [SWR](https://swr.vercel.app/) for data fetching
- **Storage**: localStorage (client-side only)

## Getting Started

### Prerequisites

- Node.js 18+ or compatible runtime
- pnpm, npm, or yarn
- An [ElevenLabs API key](https://elevenlabs.io/)

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd voiceforge
```

2. Install dependencies:

```bash
pnpm install
# or
npm install
# or
yarn install
```

3. Start the development server:

```bash
pnpm dev
# or
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### First Use

1. On first load, you'll be prompted to enter your ElevenLabs API key
2. Enter your key and optionally check "Remember my key on this device"
3. Click "Save Key" to proceed
4. Browse voices, select one, and start generating voiceovers!

## Project Structure

```
/app
  /api
    /voices/route.ts       # Proxy to ElevenLabs voices API
    /tts/route.ts          # Proxy to ElevenLabs TTS API
  /layout.tsx              # Root layout with providers
  /page.tsx                # Main application page
  /globals.css             # Global styles

/components
  /ui/                     # shadcn/ui components
  ApiKeyDialog.tsx         # API key management modal
  AudioPlayer.tsx          # Simple audio player wrapper
  Header.tsx               # App header with key status
  VoiceCard.tsx            # Individual voice card
  VoiceGrid.tsx            # Voice catalog grid
  ScriptPanel.tsx          # Script editor and generation

/lib
  eleven.ts                # ElevenLabs types and helpers
  sanitize.ts              # Filename sanitization utilities
  key-provider.tsx         # API key context provider
  api-client.ts            # API client helpers
  utils.ts                 # General utilities
```

## API Routes

### `/api/voices` (GET)

Fetches available voices from ElevenLabs.

**Headers:**
- `x-elevenlabs-key`: Your ElevenLabs API key

**Response:**
```json
{
  "voices": [
    {
      "voice_id": "string",
      "name": "string",
      "category": "string",
      "labels": { "key": "value" }
    }
  ]
}
```

### `/api/tts` (POST)

Generates speech from text.

**Headers:**
- `x-elevenlabs-key`: Your ElevenLabs API key
- `Content-Type`: application/json

**Body:**
```json
{
  "voiceId": "string",
  "text": "string",
  "options": {
    "stability": 0.5,
    "similarityBoost": 0.75,
    "useSpeakerBoost": true
  }
}
```

**Response:** Audio stream (audio/mpeg)

## Security

- **API keys are never logged** on the server
- **Keys are stored client-side only** (in memory or localStorage)
- **All ElevenLabs requests are proxied** through our API routes to avoid exposing keys to the browser
- **CORS is limited** to same-origin requests
- **No server-side persistence** of user data

## Environment Variables

No environment variables are required for basic operation. Users supply their own API keys via the UI.

For development, you can optionally add:

```env
# .env.local
ELEVENLABS_API_KEY=your_dev_key_here
```

Note: User-supplied keys always take precedence over environment variables.

## Testing

Run the test suite:

```bash
pnpm test
# or
npm test
```

Tests include:
- Unit tests for filename sanitization
- Integration tests for API validation

## Building for Production

```bash
pnpm build
pnpm start
```

The app will be built and optimized for production deployment.

## Deployment

Deploy to [Vercel](https://vercel.com) with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

Or deploy to any platform that supports Next.js 14:
- [Netlify](https://netlify.com)
- [Railway](https://railway.app)
- [Render](https://render.com)

## Acceptance Criteria

✅ Users can enter, reveal, remember, change, and clear their ElevenLabs API key  
✅ The app lists all voices from the user's ElevenLabs account with search/filter  
✅ Users can preview voices quickly without leaving the page  
✅ Users can paste a script, tweak settings, choose a voice, and generate MP3s  
✅ Generated audio plays in-page and downloads with sensible filenames  
✅ Errors are human-readable (401, 4xx/5xx, 429 with helpful messages)  
✅ UI is clean, modern, and responsive  
✅ Full keyboard accessibility and focus management  

## Troubleshooting

### "Missing API key" error
- Make sure you've entered your ElevenLabs API key
- Check that your key is valid and active
- Try clearing and re-entering your key

### "Failed to load voices"
- Verify your API key has access to the voices endpoint
- Check your internet connection
- Ensure your ElevenLabs account is in good standing

### Audio generation fails
- Check that your text is under 5000 characters
- Verify the selected voice is still available
- Try reducing the text length or simplifying punctuation

### "Rate limit exceeded" (429 error)
- You've hit the ElevenLabs API rate limit
- Wait a few minutes before trying again
- Consider upgrading your ElevenLabs plan

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Acknowledgments

- Powered by [ElevenLabs](https://elevenlabs.io/) for amazing AI voices
- Built with [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- Styled with [Tailwind CSS](https://tailwindcss.com/)

## Support

For issues and questions:
- Open an issue on GitHub
- Check the [ElevenLabs API Documentation](https://elevenlabs.io/docs/api-reference/text-to-speech)
- Review the [Next.js Documentation](https://nextjs.org/docs)

---

Made with ❤️ for the voice synthesis community

