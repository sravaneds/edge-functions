/// <reference types="@fastly/js-compute" />

import { getGeolocationForIpAddress } from 'fastly:geolocation';
import { getGeoPersonalizedContent } from './lib/geo-content.js';

async function geoPersonalizationHandler(req, client) {
  // The CDN request transformation adds the visitor IP for a cache key unique to that visitor.
  const ipParam = new URL(req.url).searchParams.get('ip');
  const clientIp = ipParam || client?.address;
  const location = clientIp ? getGeolocationForIpAddress(clientIp) : null;
  const content = getGeoPersonalizedContent(location?.country_code);
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': location?.country_code ? 'public, max-age=300' : 'no-store',
  };

  return new Response(JSON.stringify(content), { status: 200, headers });
}

export { geoPersonalizationHandler };