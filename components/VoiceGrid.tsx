'use client';

import { useState, useMemo } from 'react';
import { Search, Loader2 } from 'lucide-react';
import useSWR from 'swr';
import { Input } from '@/components/ui/input';
import { VoiceCard } from '@/components/VoiceCard';
import { Voice } from '@/lib/eleven';
import { fetchVoices } from '@/lib/api-client';

interface VoiceGridProps {
  apiKey: string;
  selectedVoiceId: string | null;
  onSelectVoice: (voiceId: string) => void;
  onError: (message: string) => void;
}

export function VoiceGrid({
  apiKey,
  selectedVoiceId,
  onSelectVoice,
  onError,
}: VoiceGridProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const { data, error, isLoading } = useSWR(
    apiKey ? ['voices', apiKey] : null,
    () => fetchVoices(apiKey),
    {
      revalidateOnFocus: false,
      onError: (err) => {
        onError(
          err instanceof Error ? err.message : 'Failed to load voices'
        );
      },
    }
  );

  const voices = data?.voices || [];

  const filteredVoices = useMemo(() => {
    if (!searchQuery.trim()) return voices;

    const query = searchQuery.toLowerCase();
    return voices.filter((voice: Voice) => {
      const nameMatch = voice.name.toLowerCase().includes(query);
      const categoryMatch = voice.category
        ?.toLowerCase()
        .includes(query);
      const labelsMatch = voice.labels
        ? Object.values(voice.labels).some((label) =>
            label.toLowerCase().includes(query)
          )
        : false;

      return nameMatch || categoryMatch || labelsMatch;
    });
  }, [voices, searchQuery]);

  if (error) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        Failed to load voices. Please check your API key.
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full gap-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search voices..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : filteredVoices.length === 0 ? (
        <div className="flex items-center justify-center h-64 text-muted-foreground">
          {searchQuery ? 'No voices found' : 'No voices available'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-auto">
          {filteredVoices.map((voice: Voice) => (
            <VoiceCard
              key={voice.voice_id}
              voice={voice}
              selected={selectedVoiceId === voice.voice_id}
              onSelect={() => onSelectVoice(voice.voice_id)}
              apiKey={apiKey}
              onError={onError}
            />
          ))}
        </div>
      )}
    </div>
  );
}

