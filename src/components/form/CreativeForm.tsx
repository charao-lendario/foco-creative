import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { NetworkType, ContentType, FormatType, GeneratedImage } from '../../types';
import { NetworkSelector } from './NetworkSelector';
import { ContentTypeSelector } from './ContentTypeSelector';
import { FormatSelector } from './FormatSelector';
import { ImageUpload } from './ImageUpload';
import { PromptInput } from './PromptInput';
import { Button } from '../common/Button';
import { ErrorAlert } from '../common/ErrorAlert';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import { useGeminiGeneration } from '../../hooks/useGeminiGeneration';
import { useGalleryContext } from '../../context/GalleryContext';
import { NETWORKS } from '../../utils/constants';

interface CreativeFormProps {
  onImageGenerated: (image: GeneratedImage) => void;
  onMultipleImagesGenerated?: (images: GeneratedImage[]) => void;
}

export function CreativeForm({ onImageGenerated, onMultipleImagesGenerated }: CreativeFormProps) {
  const { apiKey } = useAuth();
  const { addImage } = useGalleryContext();
  const { generate, isLoading, error, clearError } = useGeminiGeneration(apiKey);

  const [network, setNetwork] = useState<NetworkType>('instagram');
  const [contentType, setContentType] = useState<ContentType>('promotional');
  const [format, setFormat] = useState<FormatType>('post');
  const [carouselCount, setCarouselCount] = useState(3);
  const [prompt, setPrompt] = useState('');
  const [referenceImage, setReferenceImage] = useState<{ base64: string; mimeType: string } | null>(null);
  const [generatingCarousel, setGeneratingCarousel] = useState(false);
  const [carouselProgress, setCarouselProgress] = useState({ current: 0, total: 0 });

  // Resetar formato quando mudar de rede se o formato atual não for compatível
  const handleNetworkChange = (newNetwork: NetworkType) => {
    setNetwork(newNetwork);

    // Formatos disponíveis por rede
    const formatsByNetwork: Record<NetworkType, FormatType[]> = {
      instagram: ['post', 'story', 'reels', 'carousel'],
      linkedin: ['post'],
      twitter: ['post'],
    };

    // Se o formato atual não está disponível na nova rede, resetar para 'post'
    if (!formatsByNetwork[newNetwork].includes(format)) {
      setFormat('post');
    }
  };

  const selectedNetwork = NETWORKS.find((n) => n.id === network)!;

  // Determina o aspect ratio baseado no formato
  const getAspectRatio = () => {
    if (format === 'story' || format === 'reels') {
      return selectedNetwork.aspectRatios.find(ar => ar.value === '9:16') ||
             selectedNetwork.aspectRatios[0];
    }
    return selectedNetwork.aspectRatios.find(
      (ar) => ar.value === selectedNetwork.defaultAspectRatio
    )!;
  };

  const aspectRatio = getAspectRatio();
  const canGenerate = apiKey && prompt.length >= 10 && !isLoading && !generatingCarousel;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!canGenerate) return;

    if (format === 'carousel') {
      await handleCarouselGeneration();
    } else {
      await handleSingleGeneration();
    }
  };

  const handleSingleGeneration = async () => {
    try {
      const generatedImage = await generate({
        network,
        contentType,
        prompt,
        aspectRatio,
        format,
        referenceImage: referenceImage?.base64,
        referenceMimeType: referenceImage?.mimeType,
      });

      addImage(generatedImage);
      onImageGenerated(generatedImage);
      setPrompt('');
    } catch (err) {
      console.error('Generation error:', err);
    }
  };

  const handleCarouselGeneration = async () => {
    setGeneratingCarousel(true);
    setCarouselProgress({ current: 0, total: carouselCount });
    const generatedImages: GeneratedImage[] = [];

    try {
      for (let i = 0; i < carouselCount; i++) {
        setCarouselProgress({ current: i + 1, total: carouselCount });

        const carouselPrompt = `${prompt} (Image ${i + 1} of ${carouselCount} in a carousel sequence)`;

        const generatedImage = await generate({
          network,
          contentType,
          prompt: carouselPrompt,
          aspectRatio,
          format,
          referenceImage: referenceImage?.base64,
          referenceMimeType: referenceImage?.mimeType,
        });

        addImage(generatedImage);
        generatedImages.push(generatedImage);

        if (i === 0) {
          onImageGenerated(generatedImage);
        }
      }

      if (onMultipleImagesGenerated) {
        onMultipleImagesGenerated(generatedImages);
      }

      setPrompt('');
    } catch (err) {
      console.error('Carousel generation error:', err);
    } finally {
      setGeneratingCarousel(false);
      setCarouselProgress({ current: 0, total: 0 });
    }
  };

  const estimatedCost = format === 'carousel' ? (0.039 * carouselCount).toFixed(2) : '0.039';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <NetworkSelector value={network} onChange={handleNetworkChange} />

      <FormatSelector
        value={format}
        onChange={setFormat}
        network={network}
        carouselCount={carouselCount}
        onCarouselCountChange={setCarouselCount}
      />

      <ContentTypeSelector value={contentType} onChange={setContentType} />

      <ImageUpload
        onImageSelect={setReferenceImage}
        currentImage={referenceImage}
      />

      <PromptInput value={prompt} onChange={setPrompt} />

      {generatingCarousel && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <LoadingSpinner size="sm" text={`Gerando imagem ${carouselProgress.current} de ${carouselProgress.total}...`} />
        </div>
      )}

      <div className="flex items-center justify-between pt-4">
        <div className="text-sm text-gray-600">
          <div>Formato: {aspectRatio.label}</div>
          <div className="text-xs text-gray-500 mt-1">
            Custo estimado: ${estimatedCost}
            {format === 'carousel' && ` (${carouselCount} imagens)`}
          </div>
        </div>
        <Button
          type="submit"
          size="lg"
          disabled={!canGenerate}
          isLoading={isLoading || generatingCarousel}
        >
          <Sparkles className="h-5 w-5 mr-2" />
          {format === 'carousel' ? `Gerar ${carouselCount} Imagens` : 'Gerar Criativo'}
        </Button>
      </div>

      {error && (
        <ErrorAlert
          message={error.message}
          onDismiss={clearError}
        />
      )}
    </form>
  );
}
