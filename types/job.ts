export type ConversionType = "Product 3D Model" | "Logo / Silhouette" | "Photo Relief" | "Object Relief";
export type DetailQuality = "Low" | "Medium" | "High";
export type Smoothness = "Low" | "Medium" | "High";
export type JobStatus = "queued" | "processing" | "done" | "failed";

export type ConversionSettings = {
  type: ConversionType;
  width: number;
  height: number;
  depth: number;
  baseThickness: number;
  smoothness: Smoothness;
  invert: boolean;
  quality: DetailQuality;
  objectDescription: string;
};

export type ProductImage = {
  angleId: string;
  label: string;
  fileName: string;
  url: string;
};

export type ConversionJob = {
  id: string;
  fileName: string;
  originalUrl: string;
  images: ProductImage[];
  stlUrl: string;
  status: JobStatus;
  progress: number;
  step: string;
  createdAt: string;
  updatedAt: string;
  settings: ConversionSettings;
  fileSize?: string;
  error?: string;
};
