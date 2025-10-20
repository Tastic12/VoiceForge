// Types for ElevenLabs API

export interface Voice {
  voice_id: string;
  name: string;
  category?: string;
  labels?: Record<string, string>;
  preview_url?: string;
  samples?: Array<{
    sample_id: string;
    file_name: string;
    mime_type: string;
    size_bytes: number;
    hash: string;
  }>;
}

export interface VoicesResponse {
  voices: Voice[];
}

export interface VoiceSettings {
  stability?: number;
  similarity_boost?: number;
  style?: number;
  use_speaker_boost?: boolean;
}

export interface TTSRequest {
  text: string;
  model_id?: string;
  voice_settings?: VoiceSettings;
}

export interface TTSOptions {
  stability?: number;
  similarityBoost?: number;
  style?: number;
  useSpeakerBoost?: boolean;
  modelId?: string;
}

// Helper to map UI-friendly options to ElevenLabs API format
export function mapTTSOptions(options: TTSOptions): Partial<TTSRequest> {
  const mapped: Partial<TTSRequest> = {};
  
  if (options.modelId) {
    mapped.model_id = options.modelId;
  }
  
  const voiceSettings: VoiceSettings = {};
  let hasSettings = false;
  
  if (options.stability !== undefined) {
    voiceSettings.stability = options.stability;
    hasSettings = true;
  }
  
  if (options.similarityBoost !== undefined) {
    voiceSettings.similarity_boost = options.similarityBoost;
    hasSettings = true;
  }
  
  if (options.style !== undefined) {
    voiceSettings.style = options.style;
    hasSettings = true;
  }
  
  if (options.useSpeakerBoost !== undefined) {
    voiceSettings.use_speaker_boost = options.useSpeakerBoost;
    hasSettings = true;
  }
  
  if (hasSettings) {
    mapped.voice_settings = voiceSettings;
  }
  
  return mapped;
}

// Default voice settings
export const DEFAULT_VOICE_SETTINGS: TTSOptions = {
  stability: 0.5,
  similarityBoost: 0.75,
  style: 0,
  useSpeakerBoost: true,
};

