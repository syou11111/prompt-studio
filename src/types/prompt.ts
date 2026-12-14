export type AiEngine = 'sd' | 'midjourney' | 'flux' | 'novelai';

export type TagCategory =
  | 'style'
  | 'composition'
  | 'lighting'
  | 'quality'
  | 'color'
  | 'negative';

export interface TagItem {
  id: string;
  ja: string;
  en: string;
  category: TagCategory;
  description?: string;
  defaultWeight?: number;
}

export interface SelectedTag {
  id: string;
  ja: string;
  en: string;
  category: TagCategory;
  weight: number;
  isNegative: boolean;
}

export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:2' | '21:9';

export interface PromptParams {
  aspectRatio: AspectRatio;
  // Midjourney specific
  mjVersion: string;
  mjStylize: number;
  mjChaos: number;
  mjWeird: number;
  mjRaw: boolean;
  mjTile: boolean;
  // Stable Diffusion / NovelAI specific
  sdSteps: number;
  sdCfg: number;
  sdSampler: string;
  seed: string;
  // Flux / Natural language specific
  fluxTone: 'cinematic' | 'vivid' | 'natural';
}

export interface PresetItem {
  id: string;
  name: string;
  description?: string;
  engine: AiEngine;
  subjectJa: string;
  subjectEn: string;
  tags: SelectedTag[];
  customNegative: string;
  params: PromptParams;
  createdAt: number;
  isBuiltIn?: boolean;
}

export interface HistoryItem {
  id: string;
  engine: AiEngine;
  positive: string;
  negative: string;
  fullOutput: string;
  subjectJa: string;
  subjectEn: string;
  tags: SelectedTag[];
  customNegative: string;
  params: PromptParams;
  createdAt: number;
}

export type LlmProvider = 'gemini' | 'openai';

export interface LlmSettings {
  provider: LlmProvider;
  apiKey: string;
  model: string;
}
