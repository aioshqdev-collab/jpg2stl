"use client";

import Image from "next/image";
import { Check, ImagePlus, UploadCloud, X } from "lucide-react";
import { useMemo, useState } from "react";
import { MIN_PRODUCT_IMAGES, PRODUCT_IMAGE_SLOTS } from "@/lib/constants";
import { validateImageFile } from "@/lib/validation";

type SlotFile = {
  file: File;
  preview: string;
};

export function ProductImageSlots({
  files,
  onFiles,
  error,
  onError
}: {
  files: Record<string, File>;
  onFiles: (files: Record<string, File>) => void;
  error: string;
  onError: (error: string) => void;
}) {
  const [previews, setPreviews] = useState<Record<string, SlotFile>>({});
  const uploadedCount = Object.keys(files).length;

  const missingCount = useMemo(() => Math.max(MIN_PRODUCT_IMAGES - uploadedCount, 0), [uploadedCount]);

  function setSlotFile(slotId: string, file?: File) {
    if (!file) {
      return;
    }

    const message = validateImageFile(file);
    if (message) {
      onError(message);
      return;
    }

    const previousPreview = previews[slotId]?.preview;
    if (previousPreview) {
      URL.revokeObjectURL(previousPreview);
    }

    onError("");
    onFiles({ ...files, [slotId]: file });
    setPreviews((current) => ({
      ...current,
      [slotId]: {
        file,
        preview: URL.createObjectURL(file)
      }
    }));
  }

  function removeSlotFile(slotId: string) {
    const previousPreview = previews[slotId]?.preview;
    if (previousPreview) {
      URL.revokeObjectURL(previousPreview);
    }

    const nextFiles = { ...files };
    delete nextFiles[slotId];
    const nextPreviews = { ...previews };
    delete nextPreviews[slotId];
    onFiles(nextFiles);
    setPreviews(nextPreviews);
  }

  return (
    <div className="rounded-3xl border border-white/70 bg-white/80 p-5 shadow-soft dark:border-white/10 dark:bg-white/10 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-coral">Product photos</p>
          <h2 className="mt-2 text-2xl font-black">Upload each angle</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            Add at least {MIN_PRODUCT_IMAGES} photos. All 10 angles give the reconstruction more to work with.
          </p>
        </div>
        <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-black dark:bg-white/10">
          {uploadedCount}/{PRODUCT_IMAGE_SLOTS.length} uploaded
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {PRODUCT_IMAGE_SLOTS.map((slot) => {
          const preview = previews[slot.id]?.preview;

          return (
            <div
              key={slot.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-ink/70"
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 dark:border-white/10">
                <div>
                  <h3 className="text-sm font-black">{slot.label}</h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{slot.helper}</p>
                </div>
                {preview ? (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mint text-ink">
                    <Check className="h-4 w-4" />
                  </span>
                ) : null}
              </div>

              <label
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  setSlotFile(slot.id, event.dataTransfer.files[0]);
                }}
                className="block cursor-pointer p-3"
              >
                <input
                  type="file"
                  accept="image/jpeg,image/png"
                  className="sr-only"
                  onChange={(event) => setSlotFile(slot.id, event.target.files?.[0])}
                />
                {preview ? (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 dark:bg-white/5">
                    <Image src={preview} alt={`${slot.label} preview`} fill unoptimized className="object-cover" />
                  </div>
                ) : (
                  <div className="grid aspect-[4/3] place-items-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-center dark:border-white/15 dark:bg-white/5">
                    <div>
                      <UploadCloud className="mx-auto h-7 w-7 text-coral" />
                      <p className="mt-2 text-sm font-black">Upload</p>
                    </div>
                  </div>
                )}
              </label>

              <div className="flex min-h-12 items-center justify-between gap-3 px-4 pb-4">
                <p className="truncate text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {files[slot.id]?.name || "JPG or PNG"}
                </p>
                {preview ? (
                  <button
                    type="button"
                    onClick={() => removeSlotFile(slot.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:text-coral dark:bg-white/10"
                    aria-label={`Remove ${slot.label}`}
                    title={`Remove ${slot.label}`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : (
                  <ImagePlus className="h-4 w-4 text-slate-400" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 min-h-6">
        {error ? (
          <p className="text-sm font-bold text-coral">{error}</p>
        ) : missingCount > 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Add {missingCount} more {missingCount === 1 ? "photo" : "photos"} to generate.
          </p>
        ) : (
          <p className="text-sm font-bold text-mint">Ready for reconstruction.</p>
        )}
      </div>
    </div>
  );
}
