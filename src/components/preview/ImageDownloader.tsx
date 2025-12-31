import { Download } from 'lucide-react';
import { Button } from '../common/Button';

interface ImageDownloaderProps {
  imageData: string;
  filename: string;
}

export function ImageDownloader({ imageData, filename }: ImageDownloaderProps) {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${imageData}`;
    link.download = `${filename}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Button onClick={handleDownload} variant="secondary">
      <Download className="h-4 w-4 mr-2" />
      Baixar Imagem
    </Button>
  );
}
