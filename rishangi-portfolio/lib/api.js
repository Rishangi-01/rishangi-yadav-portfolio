export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

export async function fetchPortfolioData(endpoint) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    return null;
  }

  const payload = await response.json();
  return payload.data || null;
}

// Images uploaded from the admin are served by the backend at /api/uploads/<id>.
// Every backend reads the same database, so whatever host was saved
// (live, localhost, or none), load the image from the current API_URL.
const UPLOAD_PATH = /\/api\/uploads\/[a-f0-9]{24}$/i;

export function resolveImageUrl(url) {
  if (!url) return '';
  const match = UPLOAD_PATH.exec(url);
  return match ? `${API_URL}${match[0]}` : url;
}
