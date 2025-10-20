'use client';

import { useState } from 'react';
import { Wand2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AudioPlayer } from '@/components/AudioPlayer';
import { synthesize } from '@/lib/api-client';
import { generateVoiceoverFilename } from '@/lib/sanitize';

interface ScriptPanelProps {
  apiKey: string;
  selectedVoiceId: string | null;
  selectedVoiceName: string | null;
  onError: (message: string) => void;
}

const PRESETS = {
  narration: 'Welcome to our comprehensive guide on artificial intelligence. In this tutorial, we will explore the fundamental concepts and practical applications of modern AI systems.',
  promo: 'Discover the ultimate solution for your business needs. Join thousands of satisfied customers who have transformed their workflow with our innovative platform.',
  tutorial: 'In this step-by-step tutorial, you will learn how to create amazing content quickly and easily. Let\'s get started with the basics.',
};

interface GeneratedAudio {
  id: string;
  url: string;
  filename: string;
  text: string;
  timestamp: Date;
}

export function ScriptPanel({
  apiKey,
  selectedVoiceId,
  selectedVoiceName,
  onError,
}: ScriptPanelProps) {
  const [text, setText] = useState('');
  const [stability, setStability] = useState(0.5);
  const [similarityBoost, setSimilarityBoost] = useState(0.75);
  const [isGenerating, setIsGenerating] = useState(false);
  const [history, setHistory] = useState<GeneratedAudio[]>([]);

  const handlePresetChange = (preset: string) => {
    if (preset && PRESETS[preset as keyof typeof PRESETS]) {
      setText(PRESETS[preset as keyof typeof PRESETS]);
    }
  };

  const handleGenerate = async () => {
    if (!selectedVoiceId || !text.trim()) {
      onError('Please select a voice and enter some text');
      return;
    }

    if (text.length > 5000) {
      onError('Text is too long. Please keep it under 5000 characters.');
      return;
    }

    setIsGenerating(true);
    try {
      const blob = await synthesize(
        selectedVoiceId,
        text,
        {
          stability,
          similarityBoost,
          useSpeakerBoost: true,
        },
        apiKey
      );

      const url = URL.createObjectURL(blob);
      const filename = generateVoiceoverFilename(
        text.slice(0, 30),
        selectedVoiceName || 'voice'
      );

      const newAudio: GeneratedAudio = {
        id: Date.now().toString(),
        url,
        filename,
        text: text.slice(0, 50) + (text.length > 50 ? '...' : ''),
        timestamp: new Date(),
      };

      setHistory((prev) => [newAudio, ...prev.slice(0, 4)]);
    } catch (error) {
      onError(
        error instanceof Error
          ? error.message
          : 'Failed to generate voiceover'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = (audio: GeneratedAudio) => {
    const a = document.createElement('a');
    a.href = audio.url;
    a.download = audio.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="script">Script</Label>
            <Select onValueChange={handlePresetChange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Load preset..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="narration">Narration</SelectItem>
                <SelectItem value="promo">Promo</SelectItem>
                <SelectItem value="tutorial">Tutorial</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Textarea
            id="script"
            placeholder="Enter your text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-h-[200px] resize-none"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{text.length} characters</span>
            {text.length > 5000 && (
              <span className="text-destructive">
                Text too long (max 5000)
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>
              Stability: {stability.toFixed(2)}
            </Label>
            <Slider
              value={[stability]}
              onValueChange={([v]) => setStability(v)}
              min={0}
              max={1}
              step={0.01}
            />
            <p className="text-xs text-muted-foreground">
              Lower = more variable
            </p>
          </div>

          <div className="space-y-2">
            <Label>
              Clarity: {similarityBoost.toFixed(2)}
            </Label>
            <Slider
              value={[similarityBoost]}
              onValueChange={([v]) => setSimilarityBoost(v)}
              min={0}
              max={1}
              step={0.01}
            />
            <p className="text-xs text-muted-foreground">
              Higher = more similar to original
            </p>
          </div>
        </div>

        <Button
          onClick={handleGenerate}
          disabled={
            !selectedVoiceId ||
            !text.trim() ||
            isGenerating ||
            text.length > 5000
          }
          className="w-full gap-2"
          size="lg"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wand2 className="h-5 w-5" />
              Generate Voiceover
            </>
          )}
        </Button>
      </div>

      {history.length > 0 && (
        <div className="space-y-3 flex-1 overflow-auto">
          <Label>Recent Generations</Label>
          {history.map((audio) => (
            <AudioPlayer
              key={audio.id}
              src={audio.url}
              title={audio.text}
              onDownload={() => handleDownload(audio)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

