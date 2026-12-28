import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig = {
  reactStrictMode: true,
  // La portada es una página estática propia (public/web): no carga React ni los
  // estilos globales. El resto del sitio (/admin, /portal, /api) sigue en Next.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/es", destination: "/web/es.html" },
        { source: "/en", destination: "/web/en.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default withNextIntl(nextConfig);