import { GeneratedImage } from '../types';
import { LOCAL_STORAGE_KEYS, MAX_STORED_IMAGES } from '../utils/constants';

export class LocalStorageService {
  static saveApiKey(apiKey: string): void {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEYS.API_KEY, apiKey);
    } catch (error) {
      console.error('Failed to save API key:', error);
    }
  }

  static getApiKey(): string | null {
    try {
      return localStorage.getItem(LOCAL_STORAGE_KEYS.API_KEY);
    } catch (error) {
      console.error('Failed to get API key:', error);
      return null;
    }
  }

  static clearApiKey(): void {
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEYS.API_KEY);
    } catch (error) {
      console.error('Failed to clear API key:', error);
    }
  }

  static saveImage(image: GeneratedImage): void {
    try {
      const history = this.getImageHistory();

      const updatedHistory = [image, ...history];

      if (updatedHistory.length > MAX_STORED_IMAGES) {
        updatedHistory.splice(MAX_STORED_IMAGES);
      }

      localStorage.setItem(
        LOCAL_STORAGE_KEYS.IMAGE_HISTORY,
        JSON.stringify(updatedHistory)
      );
    } catch (error) {
      console.error('Failed to save image:', error);
    }
  }

  static getImageHistory(): GeneratedImage[] {
    try {
      const data = localStorage.getItem(LOCAL_STORAGE_KEYS.IMAGE_HISTORY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to get image history:', error);
      return [];
    }
  }

  static removeImage(id: string): void {
    try {
      const history = this.getImageHistory();
      const updatedHistory = history.filter(img => img.id !== id);
      localStorage.setItem(
        LOCAL_STORAGE_KEYS.IMAGE_HISTORY,
        JSON.stringify(updatedHistory)
      );
    } catch (error) {
      console.error('Failed to remove image:', error);
    }
  }

  static clearHistory(): void {
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEYS.IMAGE_HISTORY);
    } catch (error) {
      console.error('Failed to clear history:', error);
    }
  }

  static getStorageSize(): number {
    try {
      let totalSize = 0;
      for (const key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          totalSize += localStorage[key].length + key.length;
        }
      }
      return totalSize / (1024 * 1024);
    } catch (error) {
      console.error('Failed to calculate storage size:', error);
      return 0;
    }
  }
}
