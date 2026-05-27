"use client";

import { ImagePlus, UploadCloud, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { validateImageFile } from "@/lib/validation";

export function UploadDropzone({
  file,
  onFile,
  error,
  onError
}: {
  file: File | null;
  onFile: (file: File | null) => void;
  error: string;
  onError: (error: string) => void;
}) {
  const [preview, setPreview] = useState<string>("");
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const acceptFile = useCallback(
    (nextFile?: File) => {
      if (!nextFile) {
        return;
      }
      const message = validateImageFile(nextFile);
      if (message) {
        onError(message);
        onFile(null);
        return;
      }
      onError("");
      onFile(nextFile);
    },
    [onError, onFile]
  );

  return (
    <div>
      <label
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          acceptFile(event.dataTransfer.files[0]);
        }}
        className={`flex min-h-[280px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed p-5 text-center shadow-soft ${
          dragging
            ? "border-coral bg-coral/10"
            : "border-slate-200 bg-white/80 dark:border-white/10 dark:bg-white/10"
        }`}
      >
        <input
          type="file"
          accept="image/jpeg,image/png"
          className="sr-only"
          onChange={(event) => acceptFile(event.target.files?.[0])}
        />
        {preview ? (
          <div className="w-full">
            <Image
              src={preview}
              alt="Uploaded preview"
              width={720}
              height={420}
              unoptimized
              className="mx-auto max-h-64 rounded-2xl object-contain shadow-md"
            />
            <div className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
              <ImagePlus className="h-4 w-4" />
              {file?.name}
            </div>
          </div>
        ) : (
          <>
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-mint/15 text-mint">
              <UploadCloud className="h-8 w-8" />
            </span>
            <p className="mt-5 text-xl font-black">Upload your image</p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-300">
              Drag in a JPG or PNG, or tap to choose one. Keep it under 10MB.
            </p>
          </>
        )}
      </label>
      <div className="mt-3 flex min-h-6 items-center justify-between">
        <p className="text-sm text-coral">{error}</p>
        {file ? (
          <button
            type="button"
            onClick={() => onFile(null)}
            className="inline-flex items-center gap-1 text-sm font-bold text-slate-500 hover:text-coral"
          >
            <X className="h-4 w-4" />
            Remove
          </button>
        ) : null}
      </div>
    </div>
  );
}
