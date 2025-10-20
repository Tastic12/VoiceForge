# VoiceForge - Quick Setup Guide

## Prerequisites

Before you begin, ensure you have:

1. **Node.js 18+** installed on your system
2. **pnpm** (recommended), npm, or yarn
3. **An ElevenLabs API key** - Get one at [elevenlabs.io](https://elevenlabs.io/)

## Installation Steps

### 1. Install Dependencies

```bash
pnpm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- shadcn/ui components
- SWR for data fetching

### 2. Start Development Server

```bash
pnpm dev
```

The app will start at `http://localhost:3000`

### 3. Configure Your API Key

When you first open the app:

1. You'll see a dialog asking for your ElevenLabs API key
2. Enter your key (starts with `sk_...`)
3. Optionally check "Remember my key on this device" to save it in localStorage
4. Click "Save Key"

**Note**: Your API key is:
- ✅ Stored locally in your browser (if you choose "Remember")
- ✅ Never sent to our servers (except proxied to ElevenLabs)
- ✅ Never logged anywhere
- ✅ Fully under your control

## Usage

### Selecting a Voice

1. Browse the voice library on the left panel
2. Use the search bar to filter by name, category, or tags
3. Click "Preview" on any voice to hear a sample
4. Click on a voice card to select it (radio button)

### Generating a Voiceover

1. Select a voice from the library
2. In the right panel, enter or paste your text
3. Optionally adjust:
   - **Stability**: Lower = more variable/expressive
   - **Clarity**: Higher = closer to original voice
4. Click "Generate Voiceover"
5. Listen to the result in the audio player
6. Download using the download button

### Using Presets

Click the "Load preset..." dropdown to quickly fill in example text for:
- **Narration**: Suitable for audiobooks and documentaries
- **Promo**: Marketing and promotional content
- **Tutorial**: Educational and instructional content

### Managing Your API Key

Click the key icon in the top-right to:
- View your current key (masked)
- Change to a different key
- Clear your key completely

## Project Structure

```
voiceforge/
├── app/                    # Next.js App Router
│   ├── api/               # API routes (proxy to ElevenLabs)
│   │   ├── voices/        # GET /api/voices
│   │   └── tts/           # POST /api/tts
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/                # shadcn/ui components
│   ├── ApiKeyDialog.tsx   # API key modal
│   ├── AudioPlayer.tsx    # Audio playback
│   ├── Header.tsx         # App header
│   ├── ScriptPanel.tsx    # Text editor & generation
│   ├── VoiceCard.tsx      # Voice display card
│   └── VoiceGrid.tsx      # Voice library
├── lib/                   # Utilities & types
│   ├── eleven.ts          # ElevenLabs types
│   ├── sanitize.ts        # Filename helpers
│   ├── key-provider.tsx   # API key context
│   ├── api-client.ts      # API helpers
│   └── utils.ts           # General utilities
└── public/                # Static assets
```

## Development Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linter
pnpm lint

# Run tests
pnpm test
```

## Troubleshooting

### Port Already in Use

If port 3000 is already in use:

```bash
# Use a different port
PORT=3001 pnpm dev
```

### Missing Dependencies

If you see module not found errors:

```bash
# Clean install
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### API Key Issues

If your API key isn't working:

1. Verify it's a valid ElevenLabs API key
2. Check it hasn't expired
3. Ensure your ElevenLabs account is active
4. Try clearing and re-entering the key

### Build Errors

If the build fails:

```bash
# Check TypeScript errors
pnpm tsc --noEmit

# Clean Next.js cache
rm -rf .next
pnpm build
```

## Environment Variables (Optional)

For development, you can create a `.env.local` file:

```env
# Optional: Development API key
ELEVENLABS_API_KEY=your_key_here
```

**Note**: User-supplied keys via the UI always take precedence.

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository on [Vercel](https://vercel.com)
3. Deploy (no environment variables needed)

### Deploy to Other Platforms

VoiceForge works on any platform that supports Next.js 14:

- **Netlify**: Use the Netlify CLI or Git integration
- **Railway**: Connect your GitHub repo
- **Render**: Configure as a Node.js app with `pnpm build && pnpm start`

## Testing Your Installation

1. **Check the server**: Visit `http://localhost:3000`
2. **Enter an API key**: Use a valid ElevenLabs key
3. **Load voices**: Verify the voice library loads
4. **Preview a voice**: Click "Preview" on any voice
5. **Generate audio**: Type some text and generate

If all steps work, you're ready to go! 🎉

## Getting Help

- **Issues**: Open an issue on GitHub
- **ElevenLabs API Docs**: [elevenlabs.io/docs](https://elevenlabs.io/docs)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)

## Next Steps

- Explore different voices and their characteristics
- Try different stability and clarity settings
- Generate longer-form content
- Download and use your voiceovers

Happy voice forging! 🎙️✨

