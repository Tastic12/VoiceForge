'use client';

import { useState } from 'react';
import { Play, Loader2, Mic2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Voice } from '@/lib/eleven';
import { cn } from '@/lib/utils';
import { synthesize } from '@/lib/api-client';

interface VoiceCardProps {
  voice: Voice;
  selected: boolean;
  onSelect: () => void;
  apiKey: string;
  onError: (message: string) => void;
}

export function VoiceCard({
  voice,
  selected,
  onSelect,
  apiKey,
  onError,
}: VoiceCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const handlePreview = async () => {
    if (audioUrl) {
      // If we already have audio, just play it
      const audio = new Audio(audioUrl);
      audio.play();
      return;
    }

    setIsPlaying(true);
    try {
      const sampleText = `Hello, this is a preview of the ${voice.name} voice.`;
      const blob = await synthesize(voice.voice_id, sampleText, {}, apiKey);
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
      
      const audio = new Audio(url);
      audio.play();
    } catch (error) {
      onError(
        error instanceof Error ? error.message : 'Failed to generate preview'
      );
    } finally {
      setIsPlaying(false);
    }
  };

  const labels = voice.labels
    ? Object.entries(voice.labels)
        .map(([key, value]) => value)
        .filter(Boolean)
    : [];

  return (
    <div
      className={cn(
        'group relative flex flex-col gap-3 p-4 rounded-2xl border-2 transition-all cursor-pointer hover:shadow-md',
        selected
          ? 'border-primary bg-primary/5'
          : 'border-border bg-card hover:border-primary/50'
      )}
      onClick={onSelect}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary shrink-0">
            <Mic2 className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm truncate">{voice.name}</h3>
            {voice.category && (
              <p className="text-xs text-muted-foreground capitalize">
                {voice.category}
              </p>
            )}
          </div>
        </div>
        <div className="shrink-0">
          <input
            type="radio"
            checked={selected}
            onChange={onSelect}
            className="w-4 h-4"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      </div>

      {labels.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {labels.slice(0, 3).map((label, idx) => (
            <span
              key={idx}
              className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground"
            >
              {label}
            </span>
          ))}
        </div>
      )}

      <Button
        variant="outline"
        size="sm"
        className="w-full gap-2"
        onClick={(e) => {
          e.stopPropagation();
          handlePreview();
        }}
        disabled={isPlaying}
      >
        {isPlaying ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading...
          </>
        ) : (
          <>
            <Play className="h-4 w-4" />
            Preview
          </>
        )}
      </Button>
    </div>
  );
}

