import { Trash2 } from 'lucide-react';
import { GeneratedImage } from '../../types';

interface GalleryItemProps {
  image: GeneratedImage;
  onSelect: (image: GeneratedImage) => void;
  onDelete: (id: string) => void;
}

export function GalleryItem({ image, onSelect, onDelete }: GalleryItemProps) {
  return (
    <div className="group relative bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      <button
        onClick={() => onSelect(image)}
        className="w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <img
          src={`data:image/png;base64,${image.imageData}`}
          alt={image.prompt}
          className="w-full h-48 object-cover"
        />
      </button>

      <div className="p-3">
        <p className="text-xs text-gray-600 line-clamp-2">{image.prompt}</p>
        <div className="flex items-center justify-between mt-2">
          <div className="flex gap-1">
            <span className="text-xs px-2 py-1 bg-gray-100 rounded">{image.network}</span>
            <span className="text-xs px-2 py-1 bg-gray-100 rounded">{image.aspectRatio.value}</span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(image.id);
            }}
            className="opacity-0 group-hover:opacity-100 transition-opacity text-red-600 hover:text-red-800 p-1"
            aria-label="Delete"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
