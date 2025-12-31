export type NetworkType = 'instagram' | 'linkedin' | 'twitter';

export interface AspectRatio {
  width: number;
  height: number;
  label: string;
  value: string; // "1:1", "9:16", etc
}

export interface Network {
  id: NetworkType;
  name: string;
  description: string;
  aspectRatios: AspectRatio[];
  defaultAspectRatio: string;
  icon: string;
}

export interface NetworkConfig {
  networks: Network[];
}
