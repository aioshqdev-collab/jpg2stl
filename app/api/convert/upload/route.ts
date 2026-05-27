import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { createJob } from "@/lib/jobs";
import { generateSTLFromImages } from "@/lib/mockStlGenerator";
import { productImagesFromFormData, settingsFromFormData } from "@/lib/validation";

export const runtime = "nodejs";

function safeFileName(name: string) {
  return name.replace(/[^a-z0-9._-]/gi, "_").toLowerCase();
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const productImages = productImagesFromFormData(formData);

    if (productImages.error) {
      return NextResponse.json({ error: productImages.error }, { status: 400 });
    }

    const jobId = `job_${Date.now().toString(36)}`;
    const settings = settingsFromFormData(formData);
    const uploadDir = path.join(process.cwd(), "public", "uploads", jobId);
    await mkdir(uploadDir, { recursive: true });

    const savedImages = [];
    for (const { image, slot } of productImages.images) {
      const fileName = `${slot.id}_${safeFileName(image.name || "upload.png")}`;
      const imagePath = path.join(uploadDir, fileName);
      const buffer = Buffer.from(await image.arrayBuffer());
      await writeFile(imagePath, buffer);
      savedImages.push({
        angleId: slot.id,
        label: slot.label,
        fileName,
        url: `/uploads/${jobId}/${fileName}`
      });
    }

    const generated = await generateSTLFromImages({
      jobId,
      images: savedImages,
      settings
    });

    await createJob({
      id: jobId,
      fileName: `${savedImages.length} product photos`,
      originalUrl: savedImages[0]?.url || "",
      images: savedImages,
      stlUrl: generated.stlUrl,
      settings,
      fileSize: generated.fileSize
    });

    return NextResponse.json({ jobId, status: "queued" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Could not create the STL job." }, { status: 500 });
  }
}
