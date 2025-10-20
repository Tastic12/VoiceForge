'use client';

import { useState } from 'react';
import { Eye, EyeOff, Key } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

interface ApiKeyDialogProps {
  open: boolean;
  onSave: (key: string, remember: boolean) => void;
  onClear?: () => void;
  currentKey?: string | null;
}

export function ApiKeyDialog({
  open,
  onSave,
  onClear,
  currentKey,
}: ApiKeyDialogProps) {
  const [key, setKey] = useState('');
  const [remember, setRemember] = useState(false);
  const [showKey, setShowKey] = useState(false);

  const handleSave = () => {
    if (key.trim()) {
      onSave(key.trim(), remember);
      setKey('');
      setRemember(false);
    }
  };

  const handleClear = () => {
    setKey('');
    setRemember(false);
    onClear?.();
  };

  const maskedKey = currentKey
    ? `${currentKey.slice(0, 8)}${'*'.repeat(Math.max(0, currentKey.length - 12))}${currentKey.slice(-4)}`
    : '';

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Key className="h-5 w-5" />
            ElevenLabs API Key
          </DialogTitle>
          <DialogDescription>
            Enter your ElevenLabs API key to use VoiceForge. Your key is only
            stored locally and never logged.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {currentKey && (
            <div className="space-y-2">
              <Label>Current Key</Label>
              <div className="flex items-center gap-2">
                <Input
                  type="text"
                  value={showKey ? currentKey : maskedKey}
                  readOnly
                  className="font-mono text-sm"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => setShowKey(!showKey)}
                >
                  {showKey ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="api-key">
              {currentKey ? 'New API Key' : 'API Key'}
            </Label>
            <Input
              id="api-key"
              type="password"
              placeholder="sk_..."
              value={key}
              onChange={(e) => setKey(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && key.trim()) {
                  handleSave();
                }
              }}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="remember"
              checked={remember}
              onCheckedChange={(checked) => setRemember(checked as boolean)}
            />
            <Label
              htmlFor="remember"
              className="text-sm font-normal cursor-pointer"
            >
              Remember my key on this device
            </Label>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          {currentKey && (
            <Button
              type="button"
              variant="destructive"
              onClick={handleClear}
              className="sm:mr-auto"
            >
              Clear Key
            </Button>
          )}
          <Button
            type="button"
            onClick={handleSave}
            disabled={!key.trim()}
          >
            Save Key
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

