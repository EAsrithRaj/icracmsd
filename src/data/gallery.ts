export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

/**
 * Single source of truth for gallery images.
 * Both the gallery grid and the lightbox read from this array.
 * Add real conference photographs here when available.
 */
export const galleryImages: GalleryImage[] = [];