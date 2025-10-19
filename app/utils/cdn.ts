export type UploadedImage = {
  id: string;
  file: File;
  url: string; // pseudo-CDN URL (object URL)
  name: string;
  type: string;
  size: number;
};

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export function validateImages(files: File[]): File[] {
  return files.filter((f) => ALLOWED_TYPES.has(f.type));
}

export async function uploadFilesToCdn(files: File[]): Promise<UploadedImage[]> {
  const valid = validateImages(files);
  return valid.map((file) => ({
    id: crypto.randomUUID(),
    file,
    url: URL.createObjectURL(file),
    name: file.name,
    type: file.type,
    size: file.size,
  }));
}

export async function fileFromUrl(imageUrl: string): Promise<File> {
  const res = await fetch(imageUrl);
  if (!res.ok) throw new Error(`Failed to fetch image: ${res.status}`);
  const blob = await res.blob();
  const type = blob.type || "image/jpeg";
  if (!ALLOWED_TYPES.has(type)) {
    throw new Error("Only JPG, PNG, and WebP are supported.");
  }
  const name = imageUrl.split("/").pop() || `image-${Date.now()}`;
  return new File([blob], name, { type });
}
