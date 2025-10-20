'use client';

import { useState, useEffect, useMemo } from 'react';
import { Header } from '@/components/Header';
import { ApiKeyDialog } from '@/components/ApiKeyDialog';
import { VoiceGrid } from '@/components/VoiceGrid';
import { ScriptPanel } from '@/components/ScriptPanel';
import { useApiKey } from '@/lib/key-provider';
import { useToast } from '@/components/ui/use-toast';
import useSWR from 'swr';
import { fetchVoices } from '@/lib/api-client';

export default function Home() {
  const { apiKey, setApiKey, clearApiKey, hasKey } = useApiKey();
  const { toast } = useToast();
  const [showKeyDialog, setShowKeyDialog] = useState(false);
  const [selectedVoiceId, setSelectedVoiceId] = useState<string | null>(null);

  // Fetch voices to get the selected voice name
  const { data } = useSWR(
    apiKey ? ['voices', apiKey] : null,
    () => fetchVoices(apiKey!),
    {
      revalidateOnFocus: false,
    }
  );

  const selectedVoice = useMemo(() => {
    if (!selectedVoiceId || !data?.voices) return null;
    return data.voices.find((v: any) => v.voice_id === selectedVoiceId);
  }, [selectedVoiceId, data]);

  // Show dialog on first load if no key
  useEffect(() => {
    if (!hasKey) {
      setShowKeyDialog(true);
    }
  }, [hasKey]);

  const handleSaveKey = (key: string, remember: boolean) => {
    setApiKey(key, remember);
    setShowKeyDialog(false);
    toast({
      title: 'API Key Saved',
      description: remember
        ? 'Your key has been saved locally'
        : 'Your key is active for this session',
    });
  };

  const handleClearKey = () => {
    clearApiKey();
    setSelectedVoiceId(null);
    setShowKeyDialog(false);
    toast({
      title: 'API Key Cleared',
      description: 'Your key has been removed',
      variant: 'destructive',
    });
  };

  const handleError = (message: string) => {
    toast({
      title: 'Error',
      description: message,
      variant: 'destructive',
    });
  };

  return (
    <div className="flex flex-col h-screen">
      <Header hasKey={hasKey} onKeyClick={() => setShowKeyDialog(true)} />

      <main className="flex-1 overflow-hidden">
        {!hasKey ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-4 p-8">
              <h2 className="text-2xl font-bold">Welcome to VoiceForge</h2>
              <p className="text-muted-foreground max-w-md">
                To get started, please enter your ElevenLabs API key. Your key
                is stored securely on your device and never sent to our
                servers.
              </p>
            </div>
          </div>
        ) : (
          <div className="container h-full px-4 py-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
              {/* Left Panel - Voices */}
              <div className="flex flex-col h-full min-h-0 p-6 rounded-2xl border bg-card shadow-sm">
                <div className="mb-4">
                  <h2 className="text-lg font-semibold">Voice Library</h2>
                  <p className="text-sm text-muted-foreground">
                    Select a voice and preview it
                  </p>
                </div>
                <div className="flex-1 min-h-0 overflow-hidden">
                  <VoiceGrid
                    apiKey={apiKey!}
                    selectedVoiceId={selectedVoiceId}
                    onSelectVoice={setSelectedVoiceId}
                    onError={handleError}
                  />
                </div>
              </div>

              {/* Right Panel - Script & Actions */}
              <div className="flex flex-col h-full min-h-0 p-6 rounded-2xl border bg-card shadow-sm">
                <div className="mb-4">
                  <h2 className="text-lg font-semibold">Generate Voiceover</h2>
                  <p className="text-sm text-muted-foreground">
                    {selectedVoice
                      ? `Using ${selectedVoice.name}`
                      : 'Select a voice to get started'}
                  </p>
                </div>
                <div className="flex-1 min-h-0 overflow-hidden">
                  <ScriptPanel
                    apiKey={apiKey!}
                    selectedVoiceId={selectedVoiceId}
                    selectedVoiceName={selectedVoice?.name || null}
                    onError={handleError}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t py-4 px-4 text-center text-sm text-muted-foreground">
        Powered by{' '}
        <a
          href="https://elevenlabs.io"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground"
        >
          ElevenLabs
        </a>
        {' · '}
        <a
          href="https://elevenlabs.io/docs/api-reference/text-to-speech"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground"
        >
          API Documentation
        </a>
      </footer>

      <ApiKeyDialog
        open={showKeyDialog}
        onSave={handleSaveKey}
        onClear={handleClearKey}
        currentKey={apiKey}
      />
    </div>
  );
}

