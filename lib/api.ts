/**
 * JSON Server API base URL.
 * Geliştirme: npm run dev:api ile JSON Server port 3001'de çalışır.
 */
export const API_BASE_URL =
  typeof window !== "undefined"
    ? (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001")
    : process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";
