export interface SketchfabThumbnail {
  url: string;
  width: number;
  height: number;
}

export interface SketchfabUser {
  displayName: string;
  profileUrl?: string;
}

export interface SketchfabModel {
  uid: string;
  name: string;
  viewerUrl: string;
  user: SketchfabUser;
  likeCount?: number;
  thumbnails?: { images: SketchfabThumbnail[] };
}

export interface SketchfabSearchResponse {
  results: SketchfabModel[];
  next?: string | null;
  previous?: string | null;
}
