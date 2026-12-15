/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["jsx", "js", "tsx", "ts"],
};
const path = require("path");
module.exports = {
  ...nextConfig,
  /**
   * Headers de segurança. Ausência total até 08/12/2026: o site podia ser
   * emoldurado por terceiro (clickjacking), o MIME era "adivinhado" pelo
   * navegador e não havia HSTS.
   *
   * CSP entra em Report-Only de propósito: o app usa estilo inline (MUI/Tailwind)
   * e script inline do Next; publicar a política como bloqueio quebraria página.
   * Report-only coleta as violações sem derrubar nada — vira bloqueio depois de
   * uma semana de relatório limpo.
   */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          {
            key: "Content-Security-Policy-Report-Only",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; " +
              "style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; " +
              "connect-src 'self' https:; frame-ancestors 'self'; base-uri 'self'",
          },
        ],
      },
    ];
  },
  images: {
    domains: [
      'github-readme-stats.vercel.app',
      'res.cloudinary.com',
      'firebasestorage.googleapis.com',
    ],
  },
  // Página estática do modelo de pousada (linikers/public/bside/pousada/modelo).
  // Fica fora do Pages Router de propósito: é um site one-page autônomo, com
  // CSS e JS próprios, feito para virar site de cliente. O rewrite só resolve
  // o endereço limpo, igual ao dos outros modelos (/bside/<vertical>/modelo).
  /**
   * Centralizacao na Bside (15/12/2026): as 5 LPs comerciais sairam da raiz
   * do portfolio para /bside/*. O endereco antigo responde 308 (permanente,
   * equivalente ao 301 para o Google) preservando query/UTM.
   */
  async redirects() {
    const pares = [
      ["crm", "crm"],
      ["criacao-de-sites", "criacao-de-sites"],
      ["ecommerce-maringa", "ecommerce-maringa"],
      ["consultoria-ia", "consultoria-ia"],
      ["marketing-os", "marketing-os"],
    ];
    return pares.flatMap(([de, para]) => [
      { source: `/${de}`, destination: `/bside/${para}`, permanent: true },
      { source: `/${de}/`, destination: `/bside/${para}`, permanent: true },
    ]);
  },
  async rewrites() {
    return [
      { source: "/bside/pousada/modelo", destination: "/bside/pousada/modelo/index.html" },
      { source: "/bside/pousada/modelo/", destination: "/bside/pousada/modelo/index.html" },
      // Oferta de pousada (turma de lançamento). HTML autônomo em
      // public/bside/pousadas — a rota limpa só existe por causa deste rewrite.
      { source: "/bside/pousadas", destination: "/bside/pousadas/index.html" },
      { source: "/bside/pousadas/", destination: "/bside/pousadas/index.html" },
    ];
  },
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      config.resolve.alias["@/components"] = path.join(
        __dirname,
        "src/components"
      );
      config.resolve.alias["@/styles"] = path.join(__dirname, "src/styles");
    }

    return config;
  },
};
