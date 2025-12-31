import { GoogleGenAI } from '@google/genai';
import { GenerateRequest, GeneratedImage, ApiError, ApiErrorType, RefineImageRequest } from '../types';
import { PromptEngineer } from './promptEngineer';
import { GEMINI_MODEL, COST_PER_IMAGE, TOKENS_PER_IMAGE } from '../utils/constants';

export class GeminiService {
  private client: GoogleGenAI;
  private imageModel: string = GEMINI_MODEL; // gemini-3-pro-image-preview
  private textModel: string = 'gemini-2.0-flash-exp'; // Para gerar copy

  constructor(apiKey: string) {
    if (!apiKey || apiKey.trim().length === 0) {
      throw new ApiError(ApiErrorType.INVALID_API_KEY);
    }
    this.client = new GoogleGenAI({ apiKey });
  }

  async generateImage(request: GenerateRequest): Promise<GeneratedImage> {
    const startTime = Date.now();

    try {
      const validation = PromptEngineer.validatePrompt(request.prompt);
      if (!validation.valid) {
        throw new ApiError(ApiErrorType.INVALID_PROMPT);
      }

      const engineeredPrompt = PromptEngineer.buildPrompt({
        network: request.network,
        contentType: request.contentType,
        userDescription: request.prompt,
        aspectRatio: request.aspectRatio,
      });

      // Prepare contents with reference image if provided
      const contents: any = request.referenceImage && request.referenceMimeType
        ? [
            {
              parts: [
                { text: engineeredPrompt },
                {
                  inlineData: {
                    mimeType: request.referenceMimeType,
                    data: request.referenceImage,
                  },
                },
                {
                  text: `\n\nCRITICAL INSTRUCTION FOR REFERENCE IMAGE:

Use the PERSON from the reference image above, but ADAPT them to the context described in the prompt.

KEEP (maintain from reference):
- The person's physical appearance (face, hair, skin tone, body type)
- Their identity and recognizable features

ADAPT (change to match the prompt):
- Facial expression (smile, serious, excited, etc. - whatever fits the prompt)
- Body posture and pose
- Clothing and style (must match the context)
- Environment and background (must match the prompt description)
- Lighting and mood (must match the creative tone)

⚠️ MANDATORY BRANDING REQUIREMENTS:
The person from the reference image MUST have:
1. INFINITY SYMBOL (∞) logo prominently displayed on their clothing (shirt, jacket, hoodie, etc.)
   - Make it look like professional brand sponsorship
   - Logo should be clearly visible on chest, sleeve, or back
2. BLACK SUNGLASSES with YELLOW-TINTED LENSES
   - Stylish, modern design
   - Yellow tint clearly visible in the lenses

EXAMPLE: If reference shows a serious ID photo but prompt asks for "happy celebration", use that SAME PERSON but make them smile, wear festive clothes WITH the infinity logo, BLACK sunglasses with YELLOW lenses, in a celebration setting.

The person should look natural in the new context - not like a cutout paste. Blend them seamlessly into the scene described in the prompt, but ALWAYS include the infinity logo on clothing and the yellow-tinted sunglasses.`,
                },
              ],
            },
          ]
        : [
            {
              parts: [
                { text: engineeredPrompt }
              ],
            },
          ];

      // Primeira chamada: Gerar a IMAGEM
      const imageResponse = await this.client.models.generateContent({
        model: this.imageModel,
        contents,
        config: {
          responseModalities: ['IMAGE'],
        },
      });

      if (!imageResponse || !imageResponse.candidates || imageResponse.candidates.length === 0) {
        throw new ApiError(ApiErrorType.GENERATION_FAILED);
      }

      console.log('✅ Imagem gerada com sucesso');

      const imageData = this.extractImageData(imageResponse);

      if (!imageData) {
        console.log('❌ Falha ao extrair imagem');
        throw new ApiError(ApiErrorType.GENERATION_FAILED);
      }

      // Segunda chamada: Gerar a COPY (texto da postagem)
      console.log('📝 Gerando copy da postagem...');

      const copyPrompt = PromptEngineer.buildCopyPrompt({
        network: request.network,
        contentType: request.contentType,
        userDescription: request.prompt,
      });

      const copyResponse = await this.client.models.generateContent({
        model: this.textModel,
        contents: [
          {
            parts: [{ text: copyPrompt }],
          },
        ],
      });

      const postCopy = this.extractTextContent(copyResponse);
      console.log('✅ Copy gerada:', postCopy ? 'SIM' : 'NÃO');

      const tokens = TOKENS_PER_IMAGE;
      const cost = this.calculateCost(tokens);

      const generatedImage: GeneratedImage = {
        id: this.generateId(),
        imageData,
        postCopy: postCopy || undefined,
        prompt: request.prompt,
        network: request.network,
        contentType: request.contentType,
        aspectRatio: request.aspectRatio,
        createdAt: Date.now(),
        tokens,
        cost,
        metadata: {
          generationTime: Date.now() - startTime,
          model: `${this.imageModel} + ${this.textModel}`,
        },
      };

      return generatedImage;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw this.mapApiError(error);
    }
  }

  private extractImageData(response: any): string | null {
    try {
      if (response.candidates && response.candidates[0]) {
        const candidate = response.candidates[0];
        if (candidate.content && candidate.content.parts) {
          for (const part of candidate.content.parts) {
            if (part.inlineData && part.inlineData.data) {
              return part.inlineData.data;
            }
          }
        }
      }

      console.log('Response structure:', JSON.stringify(response, null, 2));
      return null;
    } catch (error) {
      console.error('Error extracting image data:', error);
      return null;
    }
  }

  private extractTextContent(response: any): string | null {
    try {
      if (response.candidates && response.candidates[0]) {
        const candidate = response.candidates[0];

        console.log('🔍 Candidate structure:', JSON.stringify(candidate, null, 2));

        if (candidate.content && candidate.content.parts) {
          // Procurar texto em todas as parts
          let allText = '';
          for (const part of candidate.content.parts) {
            console.log('🔍 Part type:', Object.keys(part));

            if (part.text) {
              allText += part.text + '\n';
            }
          }

          if (allText.trim()) {
            console.log('✅ Texto encontrado:', allText.substring(0, 200));
            return allText.trim();
          }
        }

        // Tentar formato alternativo
        if (candidate.text) {
          console.log('✅ Texto encontrado em candidate.text');
          return candidate.text;
        }
      }

      console.log('❌ Nenhum texto encontrado na resposta');
      return null;
    } catch (error) {
      console.error('❌ Error extracting text content:', error);
      return null;
    }
  }

  private calculateCost(_tokens: number): number {
    return COST_PER_IMAGE;
  }

  private generateId(): string {
    return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private mapApiError(error: any): ApiError {
    const errorMessage = error?.message?.toLowerCase() || '';
    const errorStatus = error?.status || error?.response?.status;

    if (errorStatus === 403 || errorMessage.includes('403') || errorMessage.includes('forbidden')) {
      const customError = new ApiError(ApiErrorType.INVALID_API_KEY, error);
      customError.message = 'Sua chave API não tem acesso ao modelo de geração de imagens. Verifique se você habilitou o modelo no Google AI Studio ou tente criar uma nova chave com acesso total.';
      return customError;
    }

    if (
      errorMessage.includes('api key') ||
      errorMessage.includes('invalid key') ||
      errorMessage.includes('authentication')
    ) {
      return new ApiError(ApiErrorType.INVALID_API_KEY, error);
    }

    if (
      errorMessage.includes('429') ||
      errorMessage.includes('rate limit') ||
      errorMessage.includes('quota')
    ) {
      return new ApiError(ApiErrorType.RATE_LIMIT, error);
    }

    if (
      errorMessage.includes('network') ||
      errorMessage.includes('connection') ||
      errorMessage.includes('fetch')
    ) {
      return new ApiError(ApiErrorType.NETWORK_ERROR, error);
    }

    if (errorMessage.includes('timeout')) {
      return new ApiError(ApiErrorType.TIMEOUT, error);
    }

    return new ApiError(ApiErrorType.GENERATION_FAILED, error);
  }

  async refineImage(request: RefineImageRequest): Promise<GeneratedImage> {
    const startTime = Date.now();

    try {
      const { originalImage, refinementPrompt } = request;

      // Validar o prompt de refinamento
      const validation = PromptEngineer.validatePrompt(refinementPrompt);
      if (!validation.valid) {
        throw new ApiError(ApiErrorType.INVALID_PROMPT);
      }

      // Construir o prompt completo de refinamento
      const fullRefinementPrompt = `CRITICAL: You are refining an existing image.

ORIGINAL PROMPT: "${originalImage.prompt}"

REFINEMENT REQUEST: "${refinementPrompt}"

IMPORTANT INSTRUCTIONS:
1. KEEP EVERYTHING from the original image EXCEPT the specific changes requested
2. Maintain the same style, composition, colors, and overall aesthetic
3. Apply ONLY the refinement requested: ${refinementPrompt}
4. DO NOT change elements that were not mentioned in the refinement request

⚠️ MANDATORY BRANDING REQUIREMENTS (MUST BE MAINTAINED):
- ALL people MUST wear clothing with the INFINITY SYMBOL (∞) logo prominently displayed
- ALL people MUST wear BLACK SUNGLASSES with YELLOW-TINTED LENSES
- These branding elements are NON-NEGOTIABLE and must appear in the refined image

CONTEXT:
- Network: ${originalImage.network}
- Content Type: ${originalImage.contentType}
- Aspect Ratio: ${originalImage.aspectRatio.value}

Generate the refined image maintaining all original characteristics except for the specific refinement requested.`;

      console.log('🔄 Refinando imagem...');

      // Gerar a imagem refinada usando a imagem original como referência
      const imageResponse = await this.client.models.generateContent({
        model: this.imageModel,
        contents: [
          {
            parts: [
              { text: fullRefinementPrompt },
              {
                inlineData: {
                  mimeType: 'image/png',
                  data: originalImage.imageData,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['IMAGE'],
        },
      });

      if (!imageResponse || !imageResponse.candidates || imageResponse.candidates.length === 0) {
        throw new ApiError(ApiErrorType.GENERATION_FAILED);
      }

      console.log('✅ Imagem refinada com sucesso');

      const imageData = this.extractImageData(imageResponse);

      if (!imageData) {
        console.log('❌ Falha ao extrair imagem refinada');
        throw new ApiError(ApiErrorType.GENERATION_FAILED);
      }

      const tokens = TOKENS_PER_IMAGE;
      const cost = this.calculateCost(tokens);

      // Criar nova imagem mantendo a copy original
      const refinedImage: GeneratedImage = {
        id: this.generateId(),
        imageData,
        postCopy: originalImage.postCopy, // Manter a copy original
        prompt: `${originalImage.prompt} [Refinado: ${refinementPrompt}]`,
        network: originalImage.network,
        contentType: originalImage.contentType,
        aspectRatio: originalImage.aspectRatio,
        createdAt: Date.now(),
        tokens,
        cost,
        metadata: {
          generationTime: Date.now() - startTime,
          model: this.imageModel,
        },
      };

      return refinedImage;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw this.mapApiError(error);
    }
  }

  async validateApiKey(): Promise<boolean> {
    try {
      if (!this.client) {
        return false;
      }
      return true;
    } catch (error) {
      console.error('API Key validation error:', error);
      return false;
    }
  }
}
