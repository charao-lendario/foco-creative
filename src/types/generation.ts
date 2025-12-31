import { NetworkType, AspectRatio } from './network';

export type ContentType =
  | 'promotional'
  | 'educational'
  | 'inspirational'
  | 'announcement'
  | 'engagement';

export type FormatType = 'post' | 'story' | 'reels' | 'carousel';

export interface GenerateRequest {
  network: NetworkType;
  contentType: ContentType;
  prompt: string;
  aspectRatio: AspectRatio;
  format: FormatType;
  carouselCount?: number; // Número de imagens para carrossel (2-10)
  referenceImage?: string; // Base64 da imagem de referência
  referenceMimeType?: string; // Tipo MIME da imagem de referência (image/jpeg, image/png, etc.)
}

export interface RefineImageRequest {
  originalImage: GeneratedImage; // Imagem original a ser refinada
  refinementPrompt: string; // Instruções de ajuste (ex: "braço apontando para cima")
}

export interface GeneratedImage {
  id: string;
  imageData: string; // base64
  postCopy?: string; // Copy persuasiva gerada para a postagem
  prompt: string;
  network: NetworkType;
  contentType: ContentType;
  aspectRatio: AspectRatio;
  createdAt: number;
  tokens: number;
  cost: number;
  metadata?: {
    generationTime: number;
    model: string;
  };
}

export enum ApiErrorType {
  INVALID_API_KEY = 'INVALID_API_KEY',
  RATE_LIMIT = 'RATE_LIMIT',
  GENERATION_FAILED = 'GENERATION_FAILED',
  NETWORK_ERROR = 'NETWORK_ERROR',
  INVALID_PROMPT = 'INVALID_PROMPT',
  TIMEOUT = 'TIMEOUT',
}

export class ApiError extends Error {
  constructor(
    public type: ApiErrorType,
    public originalError?: unknown
  ) {
    super(ApiError.getErrorMessage(type));
    this.name = 'ApiError';
  }

  static getErrorMessage(type: ApiErrorType): string {
    const messages: Record<ApiErrorType, string> = {
      [ApiErrorType.INVALID_API_KEY]: 'Chave de API inválida. Verifique e tente novamente.',
      [ApiErrorType.RATE_LIMIT]: 'Limite de requisições atingido. Aguarde alguns minutos.',
      [ApiErrorType.GENERATION_FAILED]: 'Falha ao gerar imagem. Tente novamente.',
      [ApiErrorType.NETWORK_ERROR]: 'Erro de conexão. Verifique sua internet.',
      [ApiErrorType.INVALID_PROMPT]: 'Prompt inválido. Use descrições mais detalhadas.',
      [ApiErrorType.TIMEOUT]: 'Geração demorou muito. Tente com um prompt mais simples.',
    };
    return messages[type];
  }
}
