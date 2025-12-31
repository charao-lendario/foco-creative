import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { LocalStorageService } from '../services/localStorageService';
import { GeminiService } from '../services/geminiService';

interface AuthContextType {
  apiKey: string | null;
  setApiKey: (key: string) => void;
  clearApiKey: () => void;
  isValidating: boolean;
  validateApiKey: (key: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [apiKey, setApiKeyState] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);

  useEffect(() => {
    const savedKey = LocalStorageService.getApiKey();
    if (savedKey) {
      setApiKeyState(savedKey);
    }
  }, []);

  const setApiKey = (key: string) => {
    LocalStorageService.saveApiKey(key);
    setApiKeyState(key);
  };

  const clearApiKey = () => {
    LocalStorageService.clearApiKey();
    setApiKeyState(null);
  };

  const validateApiKey = async (key: string): Promise<boolean> => {
    setIsValidating(true);
    try {
      const service = new GeminiService(key);
      const isValid = await service.validateApiKey();
      return isValid;
    } catch (error) {
      return false;
    } finally {
      setIsValidating(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        apiKey,
        setApiKey,
        clearApiKey,
        isValidating,
        validateApiKey,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
