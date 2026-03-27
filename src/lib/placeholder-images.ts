export type ImageMapping = {
  [key: string]: string;
};

/**
 * Single source of truth for all bakery images.
 * These paths point to the 'public' folder.
 */
export const BakeryImages: ImageMapping = {
  "hero-cake": "/cake6.jpg",
  "featured-cake-1": "/chocklet-cake.jpg",
  "featured-cake-2": "/cake5.jpg",
  "pastry-1": "/pastry1.jpg",
  "cupcake-1": "/cupcake1.jpg",
  "workshop-1": "/workshop1.jpg",
  "blog-1": "/blog1.jpg",
  "gallery-1": "/gal1.jpg",
  "brownie": "/brownie.jpg",
  "bday-1": "/bday1.jpg",
  "bday-2": "/bday2.jpg",
  "wed-2": "/wed2.jpg",
  "cust-2": "/cust2.jpg",
  "bread-1": "/bread.jpg",
  "choc-1": "/choc.jpg",
  "mac-1": "/mac.jpg",
  "rv-1": "/rv.jpg",
  "logo": "/logo.jpg"
};

/**
 * Safely retrieves an image path. 
 * If the key is missing, it returns the logo as a fallback.
 */
export function getBakeryImage(id: string): string {
  const image = BakeryImages[id];
  if (!image) {
    console.warn(`Image ID "${id}" not found in registry. Falling back to logo.`);
    return BakeryImages["logo"] || "/logo.jpg";
  }
  return image;
}

/**
 * Legacy array support for components that iterate over images.
 */
export const PlaceHolderImages = Object.entries(BakeryImages)
  .filter(([id]) => id !== "logo")
  .map(([id, url]) => ({
    id,
    imageUrl: url,
    description: id.replace(/-/g, ' '),
    imageHint: id
  }));
