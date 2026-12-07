// Runs in the browser. Shrinks a photo before it's uploaded so the site
// never serves huge camera files. Longest side is capped at MAX_SIDE.
const MAX_SIDE = 2400;
const QUALITY = 0.85;

export async function resizeImage(file: File): Promise<Blob> {
  // GIFs would lose their animation, so leave them alone.
  if (file.type === "image/gif") return file;

  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const toBlob = (type: string) =>
    new Promise<Blob | null>((res) => canvas.toBlob(res, type, QUALITY));

  // WebP keeps transparency and is small. Fall back to JPEG if unsupported.
  let blob = await toBlob("image/webp");
  if (!blob || blob.type !== "image/webp") blob = await toBlob("image/jpeg");
  if (!blob) return file;

  // Never upload something bigger than the original.
  return blob.size < file.size ? blob : file;
}
