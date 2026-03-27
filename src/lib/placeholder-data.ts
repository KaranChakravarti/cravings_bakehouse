/**
 * Centralized registry of local assets in the public folder.
 * These IDs map to the filenames provided for the public directory.
 */
export const IMAGE_DATA = {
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
} as const;

export type ImageId = keyof typeof IMAGE_DATA;
