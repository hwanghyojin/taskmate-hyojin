const BASE_URL: string = (() => {
  if (process.env.NODE_ENV === "development")
    return "http://localhost:3000/api";
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  if (typeof window !== "undefined") return `${window.location.origin}/api`;
  return "http://localhost:3000/api";
})();

export const API_CONFIG = {
  BASE_URL,

  TIMEOUT: 5000,
} as const;
