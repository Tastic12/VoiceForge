'use client';

import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AudioPlayerProps {
  src: string;
  title?: string;
  onDownload?: () => void;
  downloadFilename?: string;
}

export function AudioPlayer({
  src,
  title,
  onDownload,
  downloadFilename,
}: AudioPlayerProps) {
  return (
    <div className="flex flex-col gap-2 p-4 rounded-lg border bg-card">
      {title && (
        <div className="text-sm font-medium text-card-foreground">{title}</div>
      )}
      <div className="flex items-center gap-2">
        <audio
          src={src}
          controls
          className="flex-1"
          style={{ maxHeight: '40px' }}
        />
        {onDownload && (
          <Button
            variant="outline"
            size="icon"
            onClick={onDownload}
            title="Download"
          >
            <Download className="h-4 w-4" />
          </Button>
        )}
        {!onDownload && downloadFilename && (
          <Button variant="outline" size="icon" asChild>
            <a href={src} download={downloadFilename} title="Download">
              <Download className="h-4 w-4" />
            </a>
          </Button>
        )}
      </div>
    </div>
  );
}

