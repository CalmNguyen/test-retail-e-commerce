// This file declares TypeScript types used throughout the project, ensuring type safety for components and utilities.

export type UploadedImage = {
  url: string;
  name: string;
  size: number;
};

export type OcrResultItem = {
  text: string;
  confidence: number;
};