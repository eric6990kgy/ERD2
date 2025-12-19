export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  currency: string;
  imageUrl: string;
  features: string[];
}

export interface ComparisonRow {
  element: string;
  englishOriginal: string;
  frenchTranscreation: string;
  rationale: string;
}

export enum ChatStatus {
  ONLINE = 'ONLINE',
  OFFLINE = 'OFFLINE'
}