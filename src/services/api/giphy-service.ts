/**
 * Giphy Service
 * Handles GIF search and media embedding.
 */

const GIPHY_API_BASE = 'https://api.giphy.com/v1';
const GIPHY_API_KEY = import.meta.env.VITE_GIPHY_API_KEY;

export interface GiphyGif {
  id: string;
  title: string;
  images: {
    original: {
      url: string;
      width: string;
      height: string;
      size: string;
    };
    fixed_width: {
      url: string;
      width: string;
      height: string;
      size: string;
    };
    preview_gif: {
      url: string;
      width: string;
      height: string;
      size: string;
    };
    downsized_medium: {
      url: string;
      width: string;
      height: string;
      size: string;
    };
  };
  url: string;
}

export interface GiphySearchResponse {
  data: GiphyGif[];
  pagination: {
    total_count: number;
    count: number;
    offset: number;
  };
  meta: {
    status: number;
    msg: string;
    response_id: string;
  };
}

export interface GiphyTrendingResponse {
  data: GiphyGif[];
  pagination: GiphySearchResponse['pagination'];
  meta: GiphySearchResponse['meta'];
}

function buildUrl(endpoint: string, params: Record<string, string>): string {
  const url = new URL(`${GIPHY_API_BASE}${endpoint}`);
  url.searchParams.set('api_key', GIPHY_API_KEY);
  Object.entries(params).forEach(([key, value]) => {
    if (value) url.searchParams.set(key, value);
  });
  return url.toString();
}

export async function searchGifs(
  query: string,
  options: { limit?: number; offset?: number; rating?: 'g' | 'pg' | 'pg-13' | 'r' } = {}
): Promise<GiphyGif[]> {
  if (!GIPHY_API_KEY) {
    throw new Error('Giphy API key not configured');
  }

  const url = buildUrl('/gifs/search', {
    q: query,
    limit: String(options.limit ?? 20),
    offset: String(options.offset ?? 0),
    rating: options.rating ?? 'pg-13',
    lang: 'en',
  });

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Giphy search failed: ${response.status}`);
  }

  const data: GiphySearchResponse = await response.json();
  return data.data;
}

export async function getTrendingGifs(
  options: { limit?: number; offset?: number; rating?: 'g' | 'pg' | 'pg-13' | 'r' } = {}
): Promise<GiphyGif[]> {
  if (!GIPHY_API_KEY) {
    throw new Error('Giphy API key not configured');
  }

  const url = buildUrl('/gifs/trending', {
    limit: String(options.limit ?? 20),
    offset: String(options.offset ?? 0),
    rating: options.rating ?? 'pg-13',
  });

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Giphy trending failed: ${response.status}`);
  }

  const data: GiphyTrendingResponse = await response.json();
  return data.data;
}

export async function getRandomGif(
  tag?: string,
  rating: 'g' | 'pg' | 'pg-13' | 'r' = 'pg-13'
): Promise<GiphyGif | null> {
  if (!GIPHY_API_KEY) {
    throw new Error('Giphy API key not configured');
  }

  const params: Record<string, string> = { rating };
  if (tag) params.tag = tag;

  const url = buildUrl('/gifs/random', params);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Giphy random failed: ${response.status}`);
  }

  const data: { data: GiphyGif } = await response.json();
  return data.data;
}

export function getGiphyEmbedUrl(gifId: string): string {
  return `https://giphy.com/embed/${gifId}`;
}

export function getGiphyMediaUrl(gif: GiphyGif, variant: 'original' | 'fixed_width' | 'preview_gif' | 'downsized_medium' = 'fixed_width'): string {
  return gif.images[variant]?.url ?? gif.images.original.url;
}