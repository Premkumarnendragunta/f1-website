import { useState, useEffect } from 'react';

// Module-level cache so fetches aren't repeated on re-renders / navigation
const imageCache = {};

/**
 * Fetches the Wikipedia article thumbnail dynamically via the REST Summary API.
 * Wikipedia supports CORS — works in any browser with internet access.
 * Falls back to `fallbackUrl` if the fetch fails or no thumbnail found.
 *
 * @param {string} wikiTitle  - Exact Wikipedia article title, e.g. "Lewis Hamilton"
 * @param {string} fallbackUrl - Optional initial/fallback image URL
 */
export function useWikiImage(wikiTitle, fallbackUrl = '') {
    const [src, setSrc] = useState(() => imageCache[wikiTitle] || fallbackUrl);

    useEffect(() => {
        if (!wikiTitle) return;
        // Already cached
        if (imageCache[wikiTitle]) {
            setSrc(imageCache[wikiTitle]);
            return;
        }
        // Start with the fallback while loading
        setSrc(fallbackUrl);

        const controller = new AbortController();
        const slug = encodeURIComponent(wikiTitle.replace(/ /g, '_'));
        fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${slug}`, {
            signal: controller.signal,
            headers: { Accept: 'application/json' },
        })
            .then(r => {
                if (!r.ok) throw new Error('404');
                return r.json();
            })
            .then(data => {
                // Prefer the larger `originalimage` (up to 640px wide), else `thumbnail`
                const url =
                    data.originalimage?.source ||
                    data.thumbnail?.source ||
                    fallbackUrl;
                imageCache[wikiTitle] = url;
                setSrc(url);
            })
            .catch(() => {
                // Keep fallback — no crash
                imageCache[wikiTitle] = fallbackUrl;
            });

        return () => controller.abort();
    }, [wikiTitle]);

    return src;
}
