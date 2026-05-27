import {
  ACCEPTED_IMAGE_TYPES,
  CONVERSION_TYPES,
  MAX_UPLOAD_SIZE,
  MIN_PRODUCT_IMAGES,
  PRODUCT_IMAGE_SLOTS,
  QUALITY_OPTIONS,
  SMOOTHNESS_OPTIONS
} from "@/lib/constants";
import type { ConversionSettings } from "@/types/job";

export function validateImageFile(file: File) {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return "Please upload a JPG, JPEG, or PNG file.";
  }

  if (file.size > MAX_UPLOAD_SIZE) {
    return "File is too large. Try an image below 10MB.";
  }

  return null;
}

export function productImagesFromFormData(formData: FormData) {
  const images = PRODUCT_IMAGE_SLOTS.flatMap((slot) => {
    const image = formData.get(`image_${slot.id}`);
    return image instanceof File && image.size > 0
      ? [
          {
            slot,
            image
          }
        ]
      : [];
  });

  if (images.length < MIN_PRODUCT_IMAGES) {
    return {
      error: `Please upload at least ${MIN_PRODUCT_IMAGES} product photos. More angles make a better model.`,
      images: []
    };
  }

  for (const { image } of images) {
    const message = validateImageFile(image);
    if (message) {
      return { error: message, images: [] };
    }
  }

  return { error: "", images };
}

function readNumber(value: FormDataEntryValue | null, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function settingsFromFormData(formData: FormData): ConversionSettings {
  const type = String(formData.get("type") || "Product 3D Model");
  const smoothness = String(formData.get("smoothness") || "Medium");
  const quality = String(formData.get("quality") || "Medium");

  return {
    type: CONVERSION_TYPES.includes(type as ConversionSettings["type"])
      ? (type as ConversionSettings["type"])
      : "Product 3D Model",
    width: readNumber(formData.get("width"), 100),
    height: readNumber(formData.get("height"), 100),
    depth: readNumber(formData.get("depth"), 8),
    baseThickness: readNumber(formData.get("baseThickness"), 2),
    smoothness: SMOOTHNESS_OPTIONS.includes(smoothness as ConversionSettings["smoothness"])
      ? (smoothness as ConversionSettings["smoothness"])
      : "Medium",
    invert: formData.get("invert") === "true",
    quality: QUALITY_OPTIONS.includes(quality as ConversionSettings["quality"])
      ? (quality as ConversionSettings["quality"])
      : "Medium",
    objectDescription: String(formData.get("objectDescription") || "").trim()
  };
}
