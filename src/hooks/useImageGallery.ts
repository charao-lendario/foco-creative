import { useState, useEffect } from 'react';
import { GeneratedImage, NetworkType } from '../types';
import { LocalStorageService } from '../services/localStorageService';

export function useImageGallery() {
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [filteredNetwork, setFilteredNetwork] = useState<NetworkType | 'all'>('all');

  useEffect(() => {
    loadImages();
  }, []);

  const loadImages = () => {
    const history = LocalStorageService.getImageHistory();
    setImages(history);
  };

  const addImage = (image: GeneratedImage) => {
    LocalStorageService.saveImage(image);
    loadImages();
  };

  const removeImage = (id: string) => {
    LocalStorageService.removeImage(id);
    loadImages();
  };

  const clearGallery = () => {
    LocalStorageService.clearHistory();
    setImages([]);
  };

  const filterByNetwork = (network: NetworkType | 'all') => {
    setFilteredNetwork(network);
  };

  const filteredImages =
    filteredNetwork === 'all'
      ? images
      : images.filter((img) => img.network === filteredNetwork);

  const totalCost = images.reduce((sum, img) => sum + img.cost, 0);
  const totalImages = images.length;

  return {
    images: filteredImages,
    allImages: images,
    filteredNetwork,
    addImage,
    removeImage,
    clearGallery,
    filterByNetwork,
    loadImages,
    totalCost,
    totalImages,
  };
}
