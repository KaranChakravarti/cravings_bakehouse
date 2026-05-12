
import placeholderData from '@/app/lib/placeholder-images.json';

/**
 * Safely retrieves an image path.
 * If ImageKit is configured in .env, it will prepend the endpoint.
 * Otherwise, it returns the local path from placeholder-images.json.
 */
export function getBakeryImage(id: string): string {
  const image = placeholderData.placeholderImages.find((img) => img.id === id);
  const path = image?.imageUrl || "/cake6.png";
  
  const endpoint = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT;
  
  if (endpoint && !path.startsWith('http')) {
    // Ensure path doesn't have leading slash if endpoint ends with one or vice-versa
    const cleanEndpoint = endpoint.endsWith('/') ? endpoint.slice(0, -1) : endpoint;
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `${cleanEndpoint}${cleanPath}`;
  }

  return path;
}

/**
 * Registry for component iteration support.
 */
export const PlaceHolderImages = placeholderData.placeholderImages;
