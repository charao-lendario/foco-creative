import { useState } from 'react';
import { Key, Check, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../common/Button';
import { ErrorAlert } from '../common/ErrorAlert';

export function ApiKeyInput() {
  const { apiKey, setApiKey, clearApiKey, isValidating, validateApiKey } = useAuth();
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showInput, setShowInput] = useState(!apiKey);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!inputValue.trim()) {
      setError('Por favor, insira uma chave de API');
      return;
    }

    const isValid = await validateApiKey(inputValue);

    if (isValid) {
      setApiKey(inputValue);
      setInputValue('');
      setShowInput(false);
    } else {
      setError('Chave de API inválida. Verifique e tente novamente.');
    }
  };

  const handleClear = () => {
    clearApiKey();
    setShowInput(true);
    setError(null);
  };

  if (apiKey && !showInput) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-green-800">
            <Check className="h-5 w-5" />
            <span className="text-sm font-medium">API Key configurada</span>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowInput(true)}
          >
            Alterar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div>
        <label htmlFor="api-key" className="block text-sm font-medium text-gray-700 mb-2">
          <div className="flex items-center gap-2">
            <Key className="h-4 w-4" />
            <span>Chave da API Gemini</span>
          </div>
        </label>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            id="api-key"
            type="password"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Digite sua chave da API do Gemini"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isValidating}
          />
          <Button
            type="submit"
            isLoading={isValidating}
            disabled={!inputValue.trim()}
          >
            Salvar
          </Button>
          {apiKey && (
            <Button
              type="button"
              variant="danger"
              onClick={handleClear}
              disabled={isValidating}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </form>
        <p className="mt-2 text-xs text-gray-500">
          Obtenha sua chave em{' '}
          <a
            href="https://aistudio.google.com/apikey"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Google AI Studio
          </a>
        </p>
      </div>

      {error && <ErrorAlert message={error} onDismiss={() => setError(null)} />}
    </div>
  );
}
