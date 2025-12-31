import { ContentType } from '../../types';
import { CONTENT_TYPES } from '../../utils/constants';

interface ContentTypeSelectorProps {
  value: ContentType;
  onChange: (type: ContentType) => void;
}

export function ContentTypeSelector({ value, onChange }: ContentTypeSelectorProps) {
  return (
    <div>
      <label htmlFor="content-type" className="block text-sm font-medium text-gray-700 mb-2">
        Tipo de Conteúdo
      </label>
      <select
        id="content-type"
        value={value}
        onChange={(e) => onChange(e.target.value as ContentType)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        {CONTENT_TYPES.map((type) => (
          <option key={type.value} value={type.value}>
            {type.label} - {type.description}
          </option>
        ))}
      </select>
    </div>
  );
}
