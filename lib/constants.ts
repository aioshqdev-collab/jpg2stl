import type { ConversionType, DetailQuality, Smoothness } from "@/types/job";

export const MAX_UPLOAD_SIZE = 10 * 1024 * 1024;

export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png"];

export const MIN_PRODUCT_IMAGES = 8;

export const PRODUCT_IMAGE_SLOTS = [
  {
    id: "front",
    label: "Front",
    helper: "Straight-on view of the product face."
  },
  {
    id: "front-left",
    label: "Front-left",
    helper: "Rotate the product slightly to the left."
  },
  {
    id: "left",
    label: "Left",
    helper: "Capture the full left side."
  },
  {
    id: "back-left",
    label: "Back-left",
    helper: "Show the rear-left corner."
  },
  {
    id: "back",
    label: "Back",
    helper: "Straight-on back view."
  },
  {
    id: "back-right",
    label: "Back-right",
    helper: "Show the rear-right corner."
  },
  {
    id: "right",
    label: "Right",
    helper: "Capture the full right side."
  },
  {
    id: "front-right",
    label: "Front-right",
    helper: "Rotate the product slightly to the right."
  },
  {
    id: "top-angle",
    label: "Top angle",
    helper: "Look down at the product from above."
  },
  {
    id: "lower-angle",
    label: "Lower angle",
    helper: "Look upward from a low angle."
  }
] as const;

export const CONVERSION_TYPES: ConversionType[] = [
  "Product 3D Model",
  "Logo / Silhouette",
  "Photo Relief",
  "Object Relief"
];

export const SMOOTHNESS_OPTIONS: Smoothness[] = ["Low", "Medium", "High"];

export const QUALITY_OPTIONS: DetailQuality[] = ["Low", "Medium", "High"];

export const STATUS_STEPS = [
  "Uploading product photos",
  "Removing backgrounds",
  "Aligning camera angles",
  "Reconstructing mesh",
  "Texturing model",
  "Exporting STL",
  "Done"
];
