const BACKEND_URL =
  process.env.BACKEND_URL ||
  (process.env.NODE_ENV === "production" ? null : "http://localhost:4000");

if (!BACKEND_URL) {
  throw new Error("BACKEND_URL es obligatorio en producción.");
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  outputFileTracingRoot: process.cwd(),

  // Las fotos optimizadas se guardan en caché 60 días (menos trabajo del servidor al volver a visitar)
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 60,
  },

  // El navegador llama a /api/... y Next lo reenvía al backend (Express).
  // Así la cookie de sesión es del mismo dominio y no hay problemas de CORS.
  async rewrites() {
    if (!BACKEND_URL) return [];

    return [
      {
        source: "/api/:path*",
        destination: `${BACKEND_URL}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
