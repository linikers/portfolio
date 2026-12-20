import Head from "next/head";

/**
 * Grafo de entidade do site (um só, com @id estáveis): WebSite, a pessoa
 * LinikerS e a marca Bside Digital Studio. As páginas referenciam estes @id
 * em vez de repetir Person/Organization anônimos.
 *
 * Sem nome pessoal por decisão do dono (15/12/2026): a entidade pública é
 * "LinikerS"; a marca é "Bside Digital Studio" (alternateName "BS Studio").
 */
export const GRAFO_ENTIDADE = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://linikers.cloud/#website",
      url: "https://linikers.cloud/",
      name: "LinikerS",
      inLanguage: "pt-BR",
      publisher: { "@id": "https://linikers.cloud/#linikers" },
    },
    {
      "@type": "Person",
      "@id": "https://linikers.cloud/#linikers",
      name: "LinikerS",
      url: "https://linikers.cloud/",
      image: "https://linikers.cloud/profileImg.jpg",
      jobTitle: "Desenvolvedor Full Stack",
      description:
        "Desenvolvedor full-stack em Maringá/PR. Cria sites, lojas virtuais e sistemas web sob medida com Next.js, React, Node.js e automação de WhatsApp.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Maringá",
        addressRegion: "PR",
        addressCountry: "BR",
      },
      knowsAbout: [
        "desenvolvimento web",
        "Next.js",
        "React",
        "Node.js",
        "sistemas web sob medida",
        "e-commerce",
        "automação de WhatsApp",
        "inteligência artificial aplicada a negócios",
        "contratos inteligentes",
      ],
      worksFor: { "@id": "https://linikers.cloud/#bside" },
      founder: { "@id": "https://linikers.cloud/#bside" },
      sameAs: [
        "https://github.com/linikers",
        "https://www.linkedin.com/in/linikers",
        "https://x.com/linikers",
        "https://instagram.com/linikers",
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://linikers.cloud/#bside",
      name: "Bside Digital Studio",
      alternateName: ["BS Studio", "Bside"],
      url: "https://linikers.cloud/bside",
      logo: "https://linikers.cloud/bside/favicon.svg",
      description:
        "Estúdio de criação de sites, cardápio digital, agendamento online e sistemas com automação de WhatsApp em Maringá e região.",
      founder: { "@id": "https://linikers.cloud/#linikers" },
      employee: { "@id": "https://linikers.cloud/#linikers" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Maringá",
        addressRegion: "PR",
        addressCountry: "BR",
      },
      areaServed: [
        { "@type": "City", name: "Maringá" },
        { "@type": "State", name: "Paraná" },
        { "@type": "Country", name: "Brasil" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: "+55-44-99152-8386",
        availableLanguage: "Portuguese",
        areaServed: "BR",
      },
      sameAs: [
        "https://www.instagram.com/bsidedigitalstudio/",
        "https://wa.me/5544991528386",
      ],
    },
  ],
};

export default function JsonLd() {
  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(GRAFO_ENTIDADE) }}
      />
    </Head>
  );
}
