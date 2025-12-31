import { NetworkType } from '../../types';
import { NETWORKS } from '../../utils/constants';

interface NetworkSelectorProps {
  value: NetworkType;
  onChange: (network: NetworkType) => void;
}

export function NetworkSelector({ value, onChange }: NetworkSelectorProps) {
  return (
    <div>
      <label htmlFor="network" className="block text-sm font-medium text-gray-700 mb-2">
        Rede Social
      </label>
      <div className="grid grid-cols-3 gap-3">
        {NETWORKS.map((network) => (
          <button
            key={network.id}
            type="button"
            onClick={() => onChange(network.id)}
            className={`p-4 rounded-lg border-2 transition-all ${
              value === network.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300 bg-white'
            }`}
          >
            <div className="text-2xl mb-1">{network.icon}</div>
            <div className="text-sm font-medium text-gray-900">{network.name}</div>
            <div className="text-xs text-gray-500 mt-1">{network.description}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
