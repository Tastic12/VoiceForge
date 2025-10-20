'use client';

import { Key, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface HeaderProps {
  hasKey: boolean;
  onKeyClick: () => void;
}

export function Header({ hasKey, onKeyClick }: HeaderProps) {
  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-primary-foreground">
            <Wand2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">VoiceForge</h1>
            <p className="text-xs text-muted-foreground">
              Professional Text-to-Speech
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div
              className={cn(
                'h-2 w-2 rounded-full',
                hasKey ? 'bg-green-500' : 'bg-gray-300'
              )}
            />
            <span className="text-sm text-muted-foreground">
              {hasKey ? 'API Key Active' : 'No API Key'}
            </span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onKeyClick}
            className="gap-2"
          >
            <Key className="h-4 w-4" />
            {hasKey ? 'Change Key' : 'Add Key'}
          </Button>
        </div>
      </div>
    </header>
  );
}

