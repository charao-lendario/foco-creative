import { FormatType, NetworkType } from '../../types';

interface FormatSelectorProps {
  value: FormatType;
  onChange: (format: FormatType) => void;
  network: NetworkType;
  carouselCount?: number;
  onCarouselCountChange?: (count: number) => void;
}

const ALL_FORMATS = [
  { value: 'post' as FormatType, label: 'Post', icon: '📱', description: 'Post único', networks: ['instagram', 'linkedin', 'twitter'] },
  { value: 'story' as FormatType, label: 'Story', icon: '📲', description: 'Story vertical', networks: ['instagram'] },
  { value: 'reels' as FormatType, label: 'Reels', icon: '🎬', description: 'Vídeo curto', networks: ['instagram'] },
  { value: 'carousel' as FormatType, label: 'Carrossel', icon: '🎞️', description: 'Múltiplas imagens', networks: ['instagram'] },
];

export function FormatSelector({
  value,
  onChange,
  network,
  carouselCount = 3,
  onCarouselCountChange
}: FormatSelectorProps) {
  // Filtrar formatos disponíveis para a rede social selecionada
  const availableFormats = ALL_FORMATS.filter(format =>
    format.networks.includes(network)
  );
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Formato
      </label>
      <div className={`grid gap-2 mb-3 ${availableFormats.length === 1 ? 'grid-cols-1' : availableFormats.length === 2 ? 'grid-cols-2' : 'grid-cols-4'}`}>
        {availableFormats.map((format) => (
          <button
            key={format.value}
            type="button"
            onClick={() => onChange(format.value)}
            className={`p-3 rounded-lg border-2 transition-all text-center ${
              value === format.value
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300 bg-white'
            }`}
          >
            <div className="text-2xl mb-1">{format.icon}</div>
            <div className="text-xs font-medium text-gray-900">{format.label}</div>
          </button>
        ))}
      </div>

      {value === 'carousel' && onCarouselCountChange && (
        <div className="bg-blue-50 rounded-lg p-3 mt-2">
          <label htmlFor="carousel-count" className="block text-sm font-medium text-gray-700 mb-2">
            Número de imagens: {carouselCount}
          </label>
          <input
            id="carousel-count"
            type="range"
            min="2"
            max="10"
            value={carouselCount}
            onChange={(e) => onCarouselCountChange(parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-600 mt-1">
            <span>2</span>
            <span>10</span>
          </div>
        </div>
      )}
    </div>
  );
}
