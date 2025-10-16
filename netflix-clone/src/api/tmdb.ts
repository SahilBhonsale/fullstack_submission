import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const tmdb = axios.create({
  baseURL: BASE_URL,
  params: { api_key: API_KEY },
});

export function imageUrl(path: string | null, size = "w500") {
  if (!path) return "";
  return `https://image.tmdb.org/t/p/${size}${path}`;
}

export async function fetchRows() {
  const endpoints = {
    trending: "/trending/all/week",
    top_rated: "/movie/top_rated",
    action: "/discover/movie",
    comedy: "/discover/movie",
    horror: "/discover/movie",
    romance: "/discover/movie",
    documentary: "/discover/movie",
  };

  const queries: any = {
    action: { with_genres: 28 },
    comedy: { with_genres: 35 },
    horror: { with_genres: 27 },
    romance: { with_genres: 10749 },
    documentary: { with_genres: 99 },
  };

  const results: Record<string, any> = {};
  await Promise.all(
    Object.entries(endpoints).map(async ([key, ep]) => {
      const res = await tmdb.get(ep, { params: queries[key] || {} });
      results[key] = res.data.results;
    })
  );

  return results;
}

export async function fetchRandomBanner() {
  const res = await tmdb.get("/trending/all/week");
  const items = res.data.results;
  return items[Math.floor(Math.random() * items.length)];
}

export async function fetchVideoKey(mediaType: "movie" | "tv", id: number) {
  const res = await tmdb.get(`/${mediaType}/${id}/videos`);
  const video = res.data.results.find(
    (v: any) => v.site === "YouTube" && v.type === "Trailer"
  );
  return video ? video.key : null;
}
