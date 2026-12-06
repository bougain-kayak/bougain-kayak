export interface GalleryCategory {
  id: string;
  label: string;
}

export interface GalleryPhoto {
  id: string;
  /** Matches a `GalleryCategory.id`, for the filter chips. */
  category: string;
  categoryLabel: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}
