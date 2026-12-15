/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://linikers.cloud",
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api"],
      },
    ],
  },
  exclude: [
    "/admin",
    "/admin/**",
    "/api/**",
    "/login",
    "/whatsapp-qr",
    "/sendCert",
    "/dashboard",
    "/conectar",
    "/ir/whatsapp",
    "/obrigado",
    "/portfolio",
    "/criativo",
    "/perfil",
    "/components/**",
    "/bside/agenda-demo",
    "/bside/cardapio-demo",
    "/bside/hot",
    "/bside/hot/modelo",
    "/bside/salao/modelo",
    "/bside/pousada/modelo",
    "/bside/previa",
    "/bside/previa/**",
    "/bside/salao/servicos",
  ],
  // Prioridade e frequência por tipo de rota (todas iguais a 0.7/daily não dizem nada).
  transform: async (config, path) => {
    const prioridade =
      path === "/" ? 1.0 :
      path === "/bside" ? 0.9 :
      path.startsWith("/bside/") ? 0.8 :
      path.startsWith("/blog") ? 0.6 :
      path === "/contato" ? 0.3 : 0.6;
    const frequencia =
      path === "/" || path === "/bside" ? "weekly" :
      path.startsWith("/blog") ? "weekly" : "monthly";
    return {
      loc: path,
      changefreq: frequencia,
      priority: prioridade,
      lastmod: new Date().toISOString(),
    };
  },
  generateIndexSitemap: false,
  outDir: "public",
};
