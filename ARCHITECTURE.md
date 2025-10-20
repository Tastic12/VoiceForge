# VoiceForge Architecture

This document describes the technical architecture and design decisions behind VoiceForge.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         User Browser                            │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │  API Key     │  │  Voice       │  │   Script     │        │
│  │  Dialog      │  │  Grid        │  │   Panel      │        │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘        │
│         │                  │                  │                 │
│         └──────────────────┴──────────────────┘                │
│                            │                                    │
│                     ┌──────▼──────┐                           │
│                     │ KeyProvider │                           │
│                     │  (Context)  │                           │
│                     └──────┬──────┘                           │
│                            │                                    │
│                     API Key in Memory                          │
│                     or localStorage                            │
└────────────────────────────┬──────────────────────────────────┘
                             │
                             │ HTTP Requests with
                             │ x-elevenlabs-key header
                             │
┌────────────────────────────▼──────────────────────────────────┐
│                   Next.js Server (Proxy)                      │
│                                                                 │
│  ┌──────────────────┐         ┌──────────────────┐           │
│  │  GET /api/voices │         │  POST /api/tts   │           │
│  │                  │         │                  │           │
│  │ 1. Validate key  │         │ 1. Validate key  │           │
│  │ 2. Forward to    │         │ 2. Validate body │           │
│  │    ElevenLabs    │         │ 3. Forward to    │           │
│  │ 3. Return JSON   │         │    ElevenLabs    │           │
│  └────────┬─────────┘         └────────┬─────────┘           │
│           │                            │                       │
└───────────┼────────────────────────────┼───────────────────────┘
            │                            │
            │ xi-api-key header          │ xi-api-key header
            │                            │
┌───────────▼────────────────────────────▼───────────────────────┐
│                    ElevenLabs API                              │
│                                                                 │
│  GET /v1/voices              POST /v1/text-to-speech/:id       │
│  Returns: Voice metadata     Returns: Audio stream (MP3)       │
└─────────────────────────────────────────────────────────────────┘
```

## Component Architecture

### 1. Client-Side Components

#### KeyProvider (Context)
**Purpose**: Global state management for API key

```typescript
interface KeyContextValue {
  apiKey: string | null;
  setApiKey: (key: string, remember?: boolean) => void;
  clearApiKey: () => void;
  hasKey: boolean;
  getAuthHeaders: () => Record<string, string>;
}
```

**Responsibilities**:
- Load key from localStorage on mount
- Provide key to all child components
- Persist key if "remember" is enabled
- Clear key from memory and storage

#### ApiKeyDialog
**Purpose**: User interface for API key management

**Features**:
- Password input with show/hide toggle
- "Remember me" checkbox
- Masked key display for existing keys
- Change/Clear actions

#### VoiceGrid
**Purpose**: Display and filter available voices

**Features**:
- SWR data fetching with caching
- Client-side search and filter
- Loading skeletons
- Error states

**Data Flow**:
```
User → Search Input → Filter Logic → Filtered List → VoiceCard(s)
```

#### VoiceCard
**Purpose**: Display individual voice with preview

**Features**:
- Voice metadata display
- Radio button selection
- Preview generation on-demand
- In-memory audio caching

#### ScriptPanel
**Purpose**: Text input and voiceover generation

**Features**:
- Text editor with character count
- Preset dropdown
- Voice setting sliders
- Generation with progress state
- Session history (in-memory)

#### AudioPlayer
**Purpose**: Simple wrapper around HTML5 audio

**Features**:
- Native browser controls
- Download button
- Responsive sizing

#### Header
**Purpose**: App branding and key status

**Features**:
- Status indicator (visual dot)
- Quick access to key management

### 2. Server-Side API Routes

#### /api/voices (GET)
**Purpose**: Proxy to ElevenLabs voices endpoint

**Flow**:
```
1. Receive request with x-elevenlabs-key header
2. Validate key presence
3. Fetch from ElevenLabs with xi-api-key
4. Return JSON response
```

**Error Handling**:
- 401: Missing API key
- 4xx/5xx: Forward ElevenLabs errors

#### /api/tts (POST)
**Purpose**: Proxy to ElevenLabs TTS endpoint

**Flow**:
```
1. Receive request with x-elevenlabs-key header
2. Validate key and body
3. Map options to ElevenLabs format
4. Fetch from ElevenLabs
5. Stream audio response
```

**Error Handling**:
- 400: Invalid body (missing voiceId or text)
- 401: Missing API key
- 4xx/5xx: Forward ElevenLabs errors

## Data Flow

### Voice Preview Flow

```
User clicks "Preview"
    ↓
VoiceCard.handlePreview()
    ↓
synthesize(voiceId, sampleText, options, apiKey)
    ↓
POST /api/tts with x-elevenlabs-key header
    ↓
Validate and forward to ElevenLabs
    ↓
Stream audio response
    ↓
Create Blob URL
    ↓
Play in browser
```

### Voiceover Generation Flow

```
User enters text and clicks "Generate"
    ↓
ScriptPanel.handleGenerate()
    ↓
Validate text length and voice selection
    ↓
synthesize(voiceId, text, options, apiKey)
    ↓
POST /api/tts with x-elevenlabs-key header
    ↓
Validate and forward to ElevenLabs
    ↓
Stream audio response
    ↓
Create Blob URL
    ↓
Generate filename with timestamp
    ↓
Add to history
    ↓
Display AudioPlayer
```

## State Management

### Global State (Context)
- API key (memory or localStorage)

### Component State (useState)
- Dialog open/closed
- Selected voice ID
- Script text
- Voice settings (stability, clarity)
- Generation history

### Server State (SWR)
- Voice list (cached, revalidate on focus)

## Security Model

### Threat Mitigation

1. **API Key Exposure**
   - ✅ Never exposed in client-side code
   - ✅ Never logged on server
   - ✅ Transmitted via headers only
   - ✅ Stored in localStorage only if user opts in

2. **CSRF Protection**
   - ✅ Same-origin requests only
   - ✅ No cookies used

3. **XSS Protection**
   - ✅ React's built-in escaping
   - ✅ No dangerouslySetInnerHTML
   - ✅ Sanitized filenames

4. **Rate Limiting**
   - ✅ Handled by ElevenLabs API
   - ✅ User-friendly error messages

## Performance Optimizations

### Client-Side
- **Code splitting**: Next.js automatic code splitting
- **Image optimization**: Next.js Image component (if we add images)
- **Lazy loading**: Components loaded on demand
- **Memoization**: useMemo for filtered voices

### Server-Side
- **Edge runtime**: Could be deployed to edge for lower latency
- **Streaming**: Audio streamed directly to client
- **No processing**: Server is a thin proxy

### Data Fetching
- **SWR caching**: Voices cached in memory
- **Revalidation**: On focus and mount
- **Error retry**: Automatic with exponential backoff

## Browser Compatibility

### Supported Browsers
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

### Progressive Enhancement
- **Core functionality**: Works without JS (static page)
- **Audio playback**: Falls back to native controls
- **File download**: Uses native download attribute

## Scalability Considerations

### Current Scale
- **Client-side**: Handles 100s of voices efficiently
- **Server-side**: Stateless, scales horizontally
- **Storage**: No database, no state to sync

### Future Scale
- Add Redis for API response caching
- Add CDN for static assets
- Add database for persistent history
- Add WebSocket for real-time streaming

## Testing Strategy

### Unit Tests
- Utility functions (sanitize, helpers)
- Pure functions only

### Integration Tests
- API route validation
- Request/response flow
- Error handling

### E2E Tests (Future)
- Full user flows
- Cross-browser testing
- Mobile testing

## Deployment Architecture

### Recommended: Vercel
```
GitHub → Vercel Build → Edge Network → Users
```

**Benefits**:
- Zero-config deployment
- Automatic HTTPS
- Global CDN
- Edge functions
- Preview deployments

### Alternative: Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

## Monitoring & Observability

### Recommended Tools
- **Vercel Analytics**: Page views, performance
- **Sentry**: Error tracking
- **LogRocket**: Session replay
- **Datadog**: APM and logs

### Key Metrics
- Page load time
- API response time
- Error rate
- Voice fetch success rate
- TTS generation success rate

## Future Architecture Improvements

### Short-term
- Add request/response logging (without keys)
- Add Sentry for error tracking
- Add performance monitoring

### Medium-term
- Add Redis cache for voices
- Add database for persistent history
- Add user accounts and authentication

### Long-term
- Add WebSocket for real-time TTS
- Add CDN for generated audio
- Add queue system for batch processing
- Add AI-powered text optimization

---

This architecture balances simplicity, security, and scalability while maintaining a great user experience.

