/**
 * Gets the base URL for API requests
 * In development, defaults to http://localhost:3000
 * In production, uses NEXT_PUBLIC_BASE_URL or constructs from VERCEL_URL
 */
export function getBaseUrl(): string {
  // Check if we have an explicit base URL set
  if (process.env.NEXT_PUBLIC_BASE_URL) {
    return process.env.NEXT_PUBLIC_BASE_URL;
  }

  // In production, try to use VERCEL_URL if available
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  // Default to localhost for development
  return process.env.NODE_ENV === 'production' 
    ? 'https://your-domain.com' // Replace with your actual domain
    : 'http://localhost:3000';
}

