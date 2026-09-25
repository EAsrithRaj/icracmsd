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
export const galleryImages: GalleryImage[] = [
  {
    src: '/gallery/gallery-1.jpg',
    alt: 'ICRACMSD Committee Members and Faculty unveiling conference brochure'
  },
  {
    src: '/gallery/gallery-2.jpg',
    alt: 'Conference planning and organizing meeting with committee members'
  },
  {
    src: '/gallery/gallery-3.jpg',
    alt: 'MoU and conference collaboration agreement signing at Anurag University'
  },
  {
    src: '/gallery/gallery-4.jpg',
    alt: 'Organizing committee members and leadership gathering'
  },
  {
    src: '/gallery/gallery-5.jpg',
    alt: ''
  },
];