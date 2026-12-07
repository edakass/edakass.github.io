import type { ImageMetadata } from 'astro';

export async function optimizedPhoto(image: ImageMetadata): Promise<string> {
  return image.src;
}
