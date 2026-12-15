// GET /api/reviews
// Fetches the Little Knocks rating and reviews live from the Google Places API (New)
// on every request. Google's terms don't allow caching or storing this content,
// so nothing is cached here or in the browser.
//
// Settings (Cloudflare Pages > Settings > Variables and Secrets):
//   GOOGLE_PLACES_KEY  secret, an API key restricted to the Places API (New)
//   GOOGLE_PLACE_ID    the Little Knocks place ID
//
// Spending is capped in Google Cloud with a daily quota on Place Details requests.
// When the quota runs out, Google returns an error, this returns { ok: false },
// and the page falls back to a plain "Read our reviews on Google" link.

const FIELDS = ['rating', 'userRatingCount', 'googleMapsUri', 'reviews'].join(',');

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex',
    },
  });

export async function onRequestGet({ env }) {
  const key = env.GOOGLE_PLACES_KEY;
  const placeId = env.GOOGLE_PLACE_ID;
  if (!key || !placeId) return json({ ok: false, reason: 'not-configured' }, 503);

  let res;
  try {
    res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=en&regionCode=AU`, {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': FIELDS },
      cf: { cacheTtl: 0, cacheEverything: false },
    });
  } catch {
    return json({ ok: false, reason: 'network' }, 502);
  }
  if (!res.ok) {
    // 429 means the daily quota is used up.
    return json({ ok: false, reason: res.status === 429 ? 'quota' : `google-${res.status}` }, 503);
  }

  const place = await res.json();
  const reviews = (place.reviews || [])
    .map((r) => ({
      rating: r.rating,
      // Show the reviewer's own words rather than a machine translation.
      text: (r.originalText && r.originalText.text) || (r.text && r.text.text) || '',
      when: r.relativePublishTimeDescription || '',
      uri: r.googleMapsUri || place.googleMapsUri || '',
      author: {
        name: (r.authorAttribution && r.authorAttribution.displayName) || 'Google user',
        uri: (r.authorAttribution && r.authorAttribution.uri) || '',
        photo: (r.authorAttribution && r.authorAttribution.photoUri) || '',
      },
    }))
    .filter((r) => r.text.trim().length > 0);

  return json({
    ok: true,
    rating: place.rating ?? null,
    count: place.userRatingCount ?? null,
    mapsUri: place.googleMapsUri || '',
    reviews,
  });
}
