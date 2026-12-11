import { CURATED_INSTAGRAM_POSTS } from '../data/instagram';

/**
 * Fetches recent media from the Instagram Graph API when
 * `VITE_INSTAGRAM_ACCESS_TOKEN` is provided; otherwise gracefully
 * returns curated editorial frames.
 */
export async function fetchInstagramFeed(limit = 6) {
  const token = import.meta.env.VITE_INSTAGRAM_ACCESS_TOKEN;

  if (!token) {
    return {
      posts: CURATED_INSTAGRAM_POSTS.slice(0, limit),
      source: 'curated',
    };
  }

  try {
    const endpoint = `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&limit=${limit}&access_token=${encodeURIComponent(token)}`;
    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error(`Instagram API responded with ${response.status}`);
    }

    const payload = await response.json();
    const items = Array.isArray(payload?.data) ? payload.data : [];

    if (items.length === 0) {
      return {
        posts: CURATED_INSTAGRAM_POSTS.slice(0, limit),
        source: 'curated',
      };
    }

    const normalized = items.map((item) => ({
      id: item.id,
      mediaUrl: item.media_type === 'VIDEO' ? item.thumbnail_url || item.media_url : item.media_url,
      permalink: item.permalink,
      caption: item.caption || 'The Odia Photographer — Journal frame',
    }));

    return {
      posts: normalized,
      source: 'api',
    };
  } catch {
    return {
      posts: CURATED_INSTAGRAM_POSTS.slice(0, limit),
      source: 'curated',
    };
  }
}
