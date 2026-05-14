
import placeholderData from '@/app/lib/placeholder-images.json';

/**
 * Safely retrieves an image path.
 * Supports direct URLs (from database), local paths, and placeholder IDs.
 */
export function getBakeryImage(id: string): string {
  if (!id) return "/cake6.png";

  // 1. If it's already a full URL or a relative path starting with /, return it directly
  if (id.startsWith('http') || id.startsWith('data:') || id.startsWith('/')) {
    return id;
  }

  // 2. Try to find it in the placeholder registry
  const image = placeholderData.placeholderImages.find((img) => img.id === id);
  const path = image?.imageUrl || "/cake6.png";
  
  const endpoint = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT;
  
  // 3. Prepend ImageKit endpoint if configured and path is local
  if (endpoint && !path.startsWith('http')) {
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
