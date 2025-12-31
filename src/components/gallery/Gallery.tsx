import { Images, Trash2 } from 'lucide-react';
import { GeneratedImage } from '../../types';
import { useGalleryContext } from '../../context/GalleryContext';
import { GalleryItem } from './GalleryItem';
import { Button } from '../common/Button';

interface GalleryProps {
  onSelectImage: (image: GeneratedImage) => void;
}

export function Gallery({ onSelectImage }: GalleryProps) {
  const { images, totalImages, totalCost, removeImage, clearGallery } = useGalleryContext();

  if (totalImages === 0) {
    return (
      <div className="bg-gray-50 rounded-lg border border-gray-200 p-8">
        <div className="text-center">
          <Images className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Galeria vazia
          </h3>
          <p className="text-sm text-gray-600">
            Seus criativos gerados aparecerão aqui
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Galeria</h2>
          <p className="text-sm text-gray-600">
            {totalImages} {totalImages === 1 ? 'criativo' : 'criativos'} | Total gasto: ${totalCost.toFixed(2)}
          </p>
        </div>
        <Button
          variant="danger"
          size="sm"
          onClick={clearGallery}
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Limpar Tudo
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((image) => (
          <GalleryItem
            key={image.id}
            image={image}
            onSelect={onSelectImage}
            onDelete={removeImage}
          />
        ))}
      </div>
    </div>
  );
}
