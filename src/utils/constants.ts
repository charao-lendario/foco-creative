import { Network, AspectRatio, ContentType } from '../types';

export const ASPECT_RATIOS: Record<string, AspectRatio> = {
  '1:1': { width: 1, height: 1, label: 'Quadrado (1:1)', value: '1:1' },
  '9:16': { width: 9, height: 16, label: 'Vertical (9:16)', value: '9:16' },
  '16:9': { width: 16, height: 9, label: 'Horizontal (16:9)', value: '16:9' },
  '3:2': { width: 3, height: 2, label: 'Paisagem (3:2)', value: '3:2' },
  '1.91:1': { width: 1.91, height: 1, label: 'Retângulo (1.91:1)', value: '1.91:1' },
  '4:1': { width: 4, height: 1, label: 'Banner (4:1)', value: '4:1' },
  '3:1': { width: 3, height: 1, label: 'Header (3:1)', value: '3:1' },
};

export const NETWORKS: Network[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    description: 'Posts, Stories e Reels',
    icon: '📷',
    aspectRatios: [
      ASPECT_RATIOS['1:1'],
      ASPECT_RATIOS['9:16'],
    ],
    defaultAspectRatio: '1:1',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    description: 'Conteúdo profissional',
    icon: '💼',
    aspectRatios: [
      ASPECT_RATIOS['1.91:1'],
      ASPECT_RATIOS['1:1'],
      ASPECT_RATIOS['4:1'],
    ],
    defaultAspectRatio: '1.91:1',
  },
  {
    id: 'twitter',
    name: 'Twitter/X',
    description: 'Posts e banners',
    icon: '𝕏',
    aspectRatios: [
      ASPECT_RATIOS['16:9'],
      ASPECT_RATIOS['3:2'],
      ASPECT_RATIOS['3:1'],
    ],
    defaultAspectRatio: '16:9',
  },
];

export const CONTENT_TYPES: Array<{ value: ContentType; label: string; description: string }> = [
  {
    value: 'promotional',
    label: 'Promocional',
    description: 'Ofertas, vendas e promoções',
  },
  {
    value: 'educational',
    label: 'Educacional',
    description: 'Dicas, tutoriais e informação',
  },
  {
    value: 'inspirational',
    label: 'Inspiracional',
    description: 'Motivação e inspiração',
  },
  {
    value: 'announcement',
    label: 'Anúncio',
    description: 'Novidades e comunicados',
  },
  {
    value: 'engagement',
    label: 'Engajamento',
    description: 'Perguntas e interação',
  },
];

export const GEMINI_MODEL = 'gemini-3-pro-image-preview';

export const COST_PER_IMAGE = 0.039; // USD
export const TOKENS_PER_IMAGE = 1290;

export const MAX_STORED_IMAGES = 30;
export const MAX_PROMPT_LENGTH = 500;
export const MIN_PROMPT_LENGTH = 10;

export const LOCAL_STORAGE_KEYS = {
  API_KEY: 'gemini_api_key',
  IMAGE_HISTORY: 'creative_history',
} as const;
