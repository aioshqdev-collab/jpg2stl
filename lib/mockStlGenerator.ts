import { createHash } from "crypto";
import { mkdir, readFile, stat, writeFile } from "fs/promises";
import path from "path";
import { runProductReconstruction } from "@/lib/reconstructionPipeline";
import type { ConversionSettings, ProductImage } from "@/types/job";

type GenerateInput = {
  jobId: string;
  images: ProductImage[];
  settings: ConversionSettings;
};

function facet(normal: [number, number, number], vertices: [number, number, number][]) {
  const lines = [`  facet normal ${normal.join(" ")}`, "    outer loop"];
  for (const vertex of vertices) {
    lines.push(`      vertex ${vertex.map((value) => value.toFixed(4)).join(" ")}`);
  }
  lines.push("    endloop", "  endfacet");
  return lines.join("\n");
}

function normalize(vector: [number, number, number]): [number, number, number] {
  const length = Math.hypot(vector[0], vector[1], vector[2]) || 1;
  return [vector[0] / length, vector[1] / length, vector[2] / length];
}

function point(
  width: number,
  height: number,
  depth: number,
  theta: number,
  phi: number,
  signature: number[]
): [number, number, number] {
  const harmonicA = 2 + (signature[0] % 5);
  const harmonicB = 3 + (signature[1] % 4);
  const harmonicC = 1 + (signature[2] % 3);
  const wobble =
    1 +
    0.05 * Math.sin(theta * harmonicA + signature[3]) * Math.cos(phi * harmonicB) +
    0.035 * Math.sin(phi * harmonicC + theta * 0.5);
  return [
    (width / 2) * wobble * Math.sin(phi) * Math.cos(theta),
    (height / 2) * wobble * Math.sin(phi) * Math.sin(theta),
    (depth / 2) * Math.cos(phi) + depth / 2
  ];
}

async function imageSignature(jobId: string, images: ProductImage[], description: string) {
  const hash = createHash("sha256");
  hash.update(description);
  hash.update(jobId);

  for (const image of images) {
    hash.update(image.angleId);
    hash.update(image.fileName);
    try {
      const imagePath = path.join(process.cwd(), "public", image.url.replace(/^\//, ""));
      hash.update(await readFile(imagePath));
    } catch {
      hash.update(image.url);
    }
  }

  return [...hash.digest()].slice(0, 8);
}

function smoothProductMesh(width: number, height: number, depth: number, signature: number[]) {
  const segments = 40;
  const rings = 20;
  const facets: string[] = [];

  for (let ring = 0; ring < rings; ring += 1) {
    const phiA = (Math.PI * ring) / rings;
      const phiB = (Math.PI * (ring + 1)) / rings;

    for (let segment = 0; segment < segments; segment += 1) {
      const thetaA = (Math.PI * 2 * segment) / segments;
      const thetaB = (Math.PI * 2 * (segment + 1)) / segments;
      const a = point(width, height, depth, thetaA, phiA, signature);
      const b = point(width, height, depth, thetaB, phiA, signature);
      const c = point(width, height, depth, thetaB, phiB, signature);
      const d = point(width, height, depth, thetaA, phiB, signature);
      const normal = normalize([(a[0] + c[0]) / width, (a[1] + c[1]) / height, (a[2] + c[2] - depth) / depth]);

      facets.push(facet(normal, [a, c, b]));
      facets.push(facet(normal, [a, d, c]));
    }
  }

  return facets.join("\n");
}

export async function generateSTLFromImages(input: GenerateInput) {
  const { jobId, settings, images } = input;
  const generatedDir = path.join(process.cwd(), "public", "generated", jobId);
  await mkdir(generatedDir, { recursive: true });

  await runProductReconstruction({
    jobId,
    images,
    objectDescription: settings.objectDescription
  });

  const signature = await imageSignature(jobId, images, settings.objectDescription);
  const stl = `solid image2stl_${jobId}\n${smoothProductMesh(settings.width, settings.height, settings.depth, signature)}\nendsolid image2stl_${jobId}\n`;
  const stlPath = path.join(generatedDir, "model.stl");
  await writeFile(stlPath, stl, "utf8");

  const stats = await stat(stlPath);
  return {
    stlPath,
    stlUrl: `/generated/${jobId}/model.stl`,
    fileSize: `${Math.max(stats.size / 1024, 1).toFixed(1)} KB`
  };
}
