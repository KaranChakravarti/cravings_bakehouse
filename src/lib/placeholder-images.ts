import { IMAGE_DATA, ImageId } from './placeholder-data';

/**
 * Safely retrieves an image path from the local asset registry.
 * Guarantees a non-empty string fallback to /logo.jpg.
 */
export function getBakeryImage(id: string): string {
  const path = IMAGE_DATA[id as ImageId];
  return path || "/logo.jpg";
}

/**
 * Registry for components mapping.
 */
export const BakeryImages = IMAGE_DATA;

/**
 * Array support for iterating over images.
 */
export const PlaceHolderImages = Object.entries(IMAGE_DATA)
  .filter(([id]) => id !== 'logo')
  .map(([id, url]) => ({ id, imageUrl: url }));
