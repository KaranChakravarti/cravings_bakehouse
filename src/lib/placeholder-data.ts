/**
 * Centralized registry of local assets in the public folder.
 * All placeholder IDs now map to the confirmed local file cake6.png.
 */
export const IMAGE_DATA = {
  "hero-cake": "/cake6.png",
  "featured-cake-1": "/cake6.png",
  "featured-cake-2": "/cake6.png",
  "pastry-1": "/cake6.png",
  "cupcake-1": "/cake6.png",
  "workshop-1": "/cake6.png",
  "blog-1": "/cake6.png",
  "gallery-1": "/cake6.png",
  "brownie": "/cake6.png",
  "bday-1": "/cake6.png",
  "bday-2": "/cake6.png",
  "wed-2": "/cake6.png",
  "cust-2": "/cake6.png",
  "bread-1": "/cake6.png",
  "choc-1": "/cake6.png",
  "mac-1": "/cake6.png",
  "rv-1": "/cake6.png",
  "logo": "/logo.jpg"
} as const;

export type ImageId = keyof typeof IMAGE_DATA;
