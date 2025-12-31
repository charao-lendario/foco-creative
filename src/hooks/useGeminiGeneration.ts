import { useState } from 'react';
import { GenerateRequest, GeneratedImage, ApiError, RefineImageRequest } from '../types';
import { GeminiService } from '../services/geminiService';

export function useGeminiGeneration(apiKey: string | null) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [estimatedCost, setEstimatedCost] = useState(0);

  const generate = async (request: GenerateRequest): Promise<GeneratedImage> => {
    if (!apiKey) {
      const apiError = new ApiError(
        'INVALID_API_KEY' as any,
        'API key not configured'
      );
      setError(apiError);
      throw apiError;
    }

    setIsLoading(true);
    setError(null);

    try {
      const service = new GeminiService(apiKey);
      const result = await service.generateImage(request);

      setEstimatedCost(result.cost);

      return result;
    } catch (err) {
      const apiError =
        err instanceof ApiError
          ? err
          : new ApiError('GENERATION_FAILED' as any, err);
      setError(apiError);
      throw apiError;
    } finally {
      setIsLoading(false);
    }
  };

  const refine = async (request: RefineImageRequest): Promise<GeneratedImage> => {
    if (!apiKey) {
      const apiError = new ApiError(
        'INVALID_API_KEY' as any,
        'API key not configured'
      );
      setError(apiError);
      throw apiError;
    }

    setIsLoading(true);
    setError(null);

    try {
      const service = new GeminiService(apiKey);
      const result = await service.refineImage(request);

      setEstimatedCost(result.cost);

      return result;
    } catch (err) {
      const apiError =
        err instanceof ApiError
          ? err
          : new ApiError('GENERATION_FAILED' as any, err);
      setError(apiError);
      throw apiError;
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => setError(null);

  return {
    generate,
    refine,
    isLoading,
    error,
    estimatedCost,
    clearError,
  };
}
