
import imageData from '@/app/lib/placeholder-images.json';

/**
 * Safely retrieves an image path from the centralized registry.
 * If the key is missing, it returns the logo as a fallback.
 */
export function getBakeryImage(id: string): string {
  const image = imageData.placeholderImages.find(img => img.id === id);
  if (!image || !image.imageUrl) {
    const logo = imageData.placeholderImages.find(img => img.id === 'logo');
    return logo?.imageUrl || "/logo.jpg";
  }
  return image.imageUrl;
}

/**
 * Registry used for components that need to map IDs to images.
 */
export const BakeryImages = imageData.placeholderImages.reduce((acc, img) => {
  acc[img.id] = img.imageUrl;
  return acc;
}, {} as Record<string, string>);

/**
 * Legacy array support for iterating over images.
 */
export const PlaceHolderImages = imageData.placeholderImages.filter(img => img.id !== 'logo');
