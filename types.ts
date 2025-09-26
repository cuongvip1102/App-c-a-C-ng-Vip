export interface Character {
  id: number;
  file: File | null;
  previewUrl: string | null;
  selected: boolean;
}

export interface Background {
  file: File | null;
  previewUrl: string | null;
  use: boolean;
}

export interface GeneratedImage {
  id: number;
  src: string | null;
  loading: boolean;
}
