import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { KeyProvider } from '@/lib/key-provider';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'VoiceForge - Professional Text-to-Speech',
  description:
    'Create professional voiceovers with ElevenLabs AI voices. Preview voices, customize settings, and generate high-quality audio from text.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <KeyProvider>
          {children}
          <Toaster />
        </KeyProvider>
      </body>
    </html>
  );
}

