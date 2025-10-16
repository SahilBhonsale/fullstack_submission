export interface TMDBItem {
  id: number;
  title?: string;
  name?: string;
  overview: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  media_type?: string;
}
