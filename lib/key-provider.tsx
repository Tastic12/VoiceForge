'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface KeyContextValue {
  apiKey: string | null;
  setApiKey: (key: string, remember?: boolean) => void;
  clearApiKey: () => void;
  hasKey: boolean;
  getAuthHeaders: () => Record<string, string>;
}

const KeyContext = createContext<KeyContextValue | undefined>(undefined);

const STORAGE_KEY = 'elevenlabs_api_key';

export function KeyProvider({ children }: { children: React.ReactNode }) {
  const [apiKey, setApiKeyState] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load key from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setApiKeyState(stored);
      }
    }
    setIsInitialized(true);
  }, []);

  const setApiKey = (key: string, remember = false) => {
    setApiKeyState(key);
    if (typeof window !== 'undefined') {
      if (remember) {
        localStorage.setItem(STORAGE_KEY, key);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  };

  const clearApiKey = () => {
    setApiKeyState(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const getAuthHeaders = (): Record<string, string> => {
    if (!apiKey) return {};
    return { 'x-elevenlabs-key': apiKey };
  };

  const value: KeyContextValue = {
    apiKey,
    setApiKey,
    clearApiKey,
    hasKey: !!apiKey,
    getAuthHeaders,
  };

  return <KeyContext.Provider value={value}>{children}</KeyContext.Provider>;
}

export function useApiKey() {
  const context = useContext(KeyContext);
  if (context === undefined) {
    throw new Error('useApiKey must be used within a KeyProvider');
  }
  return context;
}

