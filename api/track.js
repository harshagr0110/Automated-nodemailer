const { markEmailOpened } = require('../src/services/trackingRepository');

const TRANSPARENT_GIF_BUFFER = Buffer.from(
  'R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==',
  'base64'
);

function setNoCacheHeaders(response) {
  response.setHeader('Content-Type', 'image/gif');
  response.setHeader('Content-Length', TRANSPARENT_GIF_BUFFER.length);
  response.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0, s-maxage=0');
  response.setHeader('Pragma', 'no-cache');
  response.setHeader('Expires', '0');
  response.setHeader('Surrogate-Control', 'no-store');
}

module.exports = async function handler(request, response) {
  setNoCacheHeaders(response);

  if (request.method !== 'GET') {
    response.statusCode = 405;
    return response.end(TRANSPARENT_GIF_BUFFER);
  }

  const trackingId = request.query?.id;

  if (!trackingId) {
    response.statusCode = 200;
    return response.end(TRANSPARENT_GIF_BUFFER);
  }

  try {
    await markEmailOpened(trackingId);
  } catch (error) {
    console.error('Tracking update failed:', error.message);
  }

  response.statusCode = 200;
  return response.end(TRANSPARENT_GIF_BUFFER);
};
