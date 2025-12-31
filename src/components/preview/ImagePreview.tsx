import { useState } from 'react';
import { GeneratedImage } from '../../types';
import { ImageDownloader } from './ImageDownloader';
import { Clock, DollarSign, Copy, Check, Wand2 } from 'lucide-react';

interface ImagePreviewProps {
  image: GeneratedImage | null;
  onRefine?: (image: GeneratedImage, refinementPrompt: string) => void;
  isRefining?: boolean;
}

export function ImagePreview({ image, onRefine, isRefining = false }: ImagePreviewProps) {
  const [copied, setCopied] = useState(false);
  const [showRefinement, setShowRefinement] = useState(false);
  const [refinementPrompt, setRefinementPrompt] = useState('');

  const handleCopyClick = async () => {
    if (!image?.postCopy) return;

    try {
      await navigator.clipboard.writeText(image.postCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleRefineClick = () => {
    if (!image || !onRefine || !refinementPrompt.trim()) return;

    onRefine(image, refinementPrompt);
    setRefinementPrompt('');
    setShowRefinement(false);
  };

  if (!image) {
    return (
      <div className="bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center p-12">
        <div className="text-center">
          <div className="text-4xl mb-4">🎨</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Nenhum criativo gerado
          </h3>
          <p className="text-sm text-gray-600">
            Preencha o formulário e clique em "Gerar Criativo"
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <img
          src={`data:image/png;base64,${image.imageData}`}
          alt="Generated creative"
          className="w-full h-auto rounded-lg shadow-lg"
        />
      </div>

      <div className="bg-gray-50 rounded-lg p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="h-4 w-4" />
            <span>
              {image.metadata?.generationTime
                ? `${(image.metadata.generationTime / 1000).toFixed(1)}s`
                : 'N/A'}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <DollarSign className="h-4 w-4" />
            <span>${image.cost.toFixed(3)}</span>
          </div>
        </div>

        <div className="text-sm text-gray-700">
          <div className="font-medium mb-1">Prompt:</div>
          <p className="text-gray-600 italic">"{image.prompt}"</p>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="px-2 py-1 bg-gray-200 rounded">{image.network}</span>
          <span className="px-2 py-1 bg-gray-200 rounded">{image.contentType}</span>
          <span className="px-2 py-1 bg-gray-200 rounded">{image.aspectRatio.value}</span>
        </div>

        <ImageDownloader
          imageData={image.imageData}
          filename={`creative-${image.network}-${Date.now()}`}
        />
      </div>

      {onRefine && (
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <Wand2 className="h-4 w-4 text-purple-600" />
                Refinar Imagem
              </h3>
              <p className="text-xs text-gray-600 mt-0.5">
                Mantenha tudo, mas ajuste apenas alguns detalhes
              </p>
            </div>
            <button
              onClick={() => setShowRefinement(!showRefinement)}
              className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-medium rounded-lg transition-colors"
            >
              {showRefinement ? 'Cancelar' : 'Ajustar'}
            </button>
          </div>

          {showRefinement && (
            <div className="space-y-3">
              <div>
                <textarea
                  value={refinementPrompt}
                  onChange={(e) => setRefinementPrompt(e.target.value)}
                  placeholder="Ex: o braço da pessoa deve estar apontando para cima"
                  className="w-full px-3 py-2 border border-purple-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  rows={3}
                  disabled={isRefining}
                />
                <p className="text-xs text-gray-500 mt-1">
                  💡 Dica: Seja específico sobre o que quer ajustar. O texto da postagem será mantido automaticamente.
                </p>
              </div>
              <button
                onClick={handleRefineClick}
                disabled={!refinementPrompt.trim() || isRefining}
                className="w-full px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {isRefining ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Refinando...
                  </>
                ) : (
                  <>
                    <Wand2 className="h-4 w-4" />
                    Aplicar Refinamento
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      )}

      {image.postCopy && (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                📝 Texto da Postagem
              </h3>
              <p className="text-xs text-gray-600 mt-0.5">
                Copy persuasiva no estilo Alex Hormozi
              </p>
            </div>
            <button
              onClick={handleCopyClick}
              className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3" />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  Copiar Texto
                </>
              )}
            </button>
          </div>

          <div className="bg-white rounded-lg p-4 border border-blue-100">
            <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
              {image.postCopy}
            </p>
          </div>

          <p className="text-xs text-gray-600 italic">
            💡 Legenda pronta para postar no {image.network} junto com a imagem - Hook viral + Setup-Conflito-Resolução
          </p>
        </div>
      )}
    </div>
  );
}
