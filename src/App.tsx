import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { GeneratedImage } from './types';
import { AuthProvider, useAuth } from './context/AuthContext';
import { GalleryProvider, useGalleryContext } from './context/GalleryContext';
import { ApiKeyInput } from './components/api/ApiKeyInput';
import { CreativeForm } from './components/form/CreativeForm';
import { ImagePreview } from './components/preview/ImagePreview';
import { Gallery } from './components/gallery/Gallery';
import { useGeminiGeneration } from './hooks/useGeminiGeneration';

function AppContent() {
  const { apiKey } = useAuth();
  const { addImage } = useGalleryContext();
  const { refine, isLoading: isRefining } = useGeminiGeneration(apiKey);

  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null);
  const [carouselImages, setCarouselImages] = useState<GeneratedImage[]>([]);

  const handleImageGenerated = (image: GeneratedImage) => {
    setSelectedImage(image);
    setCarouselImages([]); // Clear carousel when single image is generated
  };

  const handleMultipleImagesGenerated = (images: GeneratedImage[]) => {
    setCarouselImages(images);
    if (images.length > 0) {
      setSelectedImage(images[0]); // Show first image in preview
    }
  };

  const handleSelectImage = (image: GeneratedImage) => {
    setSelectedImage(image);
    setCarouselImages([]); // Clear carousel when selecting from gallery
  };

  const handleRefineImage = async (image: GeneratedImage, refinementPrompt: string) => {
    try {
      const refinedImage = await refine({
        originalImage: image,
        refinementPrompt,
      });

      // Adicionar imagem refinada à galeria
      addImage(refinedImage);

      // Exibir imagem refinada
      setSelectedImage(refinedImage);
      setCarouselImages([]);
    } catch (err) {
      console.error('Refinement error:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="h-8 w-8 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">
              Social Creatives
            </h1>
          </div>
          <p className="text-lg text-gray-600">
            Gerador de criativos para redes sociais com IA - Powered by Gemini 3 Pro Image Preview
          </p>
        </header>

        <div className="mb-8">
          <ApiKeyInput />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Criar Novo Criativo
            </h2>
            <CreativeForm
              onImageGenerated={handleImageGenerated}
              onMultipleImagesGenerated={handleMultipleImagesGenerated}
            />
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Preview
            </h2>
            <ImagePreview
              image={selectedImage}
              onRefine={handleRefineImage}
              isRefining={isRefining}
            />

            {carouselImages.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">
                  Carrossel ({carouselImages.length} imagens)
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {carouselImages.map((img, index) => (
                    <div
                      key={img.id}
                      onClick={() => setSelectedImage(img)}
                      className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage?.id === img.id
                          ? 'border-blue-500 ring-2 ring-blue-200'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      <img
                        src={`data:image/png;base64,${img.imageData}`}
                        alt={`Carousel ${index + 1}`}
                        className="w-full h-24 object-cover"
                      />
                      <div className="bg-gray-50 px-2 py-1 text-xs text-center text-gray-600">
                        {index + 1}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <Gallery onSelectImage={handleSelectImage} />
        </div>

        <footer className="mt-8 text-center text-sm text-gray-600">
          <p>
            Desenvolvido com React, Vite, TypeScript e Gemini AI
          </p>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <GalleryProvider>
        <AppContent />
      </GalleryProvider>
    </AuthProvider>
  );
}

export default App;
