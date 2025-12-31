import { useState } from 'react';
import { MAX_PROMPT_LENGTH, MIN_PROMPT_LENGTH } from '../../utils/constants';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function PromptInput({ value, onChange }: PromptInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const characterCount = value.length;
  const isValid = characterCount >= MIN_PROMPT_LENGTH && characterCount <= MAX_PROMPT_LENGTH;
  const isTooShort = characterCount > 0 && characterCount < MIN_PROMPT_LENGTH;
  const isTooLong = characterCount > MAX_PROMPT_LENGTH;

  return (
    <div>
      <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
        Descrição do Criativo
      </label>
      <textarea
        id="prompt"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder="Descreva o criativo que você quer gerar. Seja específico sobre cores, estilo, mensagem e elementos visuais..."
        className={`w-full px-3 py-2 border rounded-lg resize-none focus:outline-none focus:ring-2 ${
          isTooLong
            ? 'border-red-300 focus:ring-red-500'
            : 'border-gray-300 focus:ring-blue-500 focus:border-transparent'
        }`}
        rows={4}
      />
      <div className="flex items-center justify-between mt-2">
        <div className="text-xs">
          {isTooShort && (
            <span className="text-amber-600">
              Mínimo de {MIN_PROMPT_LENGTH} caracteres
            </span>
          )}
          {isTooLong && (
            <span className="text-red-600">
              Máximo de {MAX_PROMPT_LENGTH} caracteres excedido
            </span>
          )}
          {isValid && isFocused && (
            <span className="text-green-600">
              Prompt válido!
            </span>
          )}
        </div>
        <span
          className={`text-xs ${
            isTooLong ? 'text-red-600' : 'text-gray-500'
          }`}
        >
          {characterCount}/{MAX_PROMPT_LENGTH}
        </span>
      </div>
    </div>
  );
}
