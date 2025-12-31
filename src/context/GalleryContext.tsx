import { createContext, useContext, ReactNode } from 'react';
import { useImageGallery } from '../hooks/useImageGallery';
import { GeneratedImage, NetworkType } from '../types';

interface GalleryContextType {
  images: GeneratedImage[];
  allImages: GeneratedImage[];
  filteredNetwork: NetworkType | 'all';
  addImage: (image: GeneratedImage) => void;
  removeImage: (id: string) => void;
  clearGallery: () => void;
  filterByNetwork: (network: NetworkType | 'all') => void;
  loadImages: () => void;
  totalCost: number;
  totalImages: number;
}

const GalleryContext = createContext<GalleryContextType | undefined>(undefined);

export function GalleryProvider({ children }: { children: ReactNode }) {
  const gallery = useImageGallery();

  return (
    <GalleryContext.Provider value={gallery}>
      {children}
    </GalleryContext.Provider>
  );
}

export function useGalleryContext() {
  const context = useContext(GalleryContext);
  if (context === undefined) {
    throw new Error('useGalleryContext must be used within a GalleryProvider');
  }
  return context;
}
