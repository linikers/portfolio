import BsideSeo from "@/components/bside/Seo";
import OutrosServicos from "@/components/bside/OutrosServicos";
import ConsultoriaIA from "@/components/bside/ConsultoriaIA";
import Head from "next/head";
import { servico, valorDe } from "@/data/servicos";

// LP /bside/consultoria-ia — Consultoria de Precificação com IA (R$ 97, projeto único).
// O visual fica em ConsultoriaIA.tsx + ConsultoriaIA.module.css; aqui só o SEO/JSON-LD.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://linikers.cloud/bside/consultoria-ia#service",
  url: "https://linikers.cloud/bside/consultoria-ia",
  name: "Consultoria de Precificação com IA",
  provider: { "@id": "https://linikers.cloud/#bside" },
  areaServed: [
    { "@type": "City", name: "Maringá", sameAs: "https://pt.wikipedia.org/wiki/Maring%C3%A1" },
    { "@type": "Country", name: "Brasil" },
  ],
  description:
    "Análise de precificação com inteligência artificial para definir o preço ideal do seu produto. Consultoria online em todo Brasil.",
  offers: { "@type": "Offer", price: String(servico("consultoria-ia-precificacao").preco), priceCurrency: "BRL" },
};

export default function ConsultoriaIAPage() {
  return (
    <>
      <BsideSeo
        title="Consultoria de Precificação com IA | Bside Digital Studio"
        description={`Consultoria de precificação com IA em Maringá e todo Brasil. Análise inteligente de mercado, concorrência e custos para definir o preço ideal do seu produto. ${valorDe("consultoria-ia-precificacao")}.`}
        ogImage="/bside/og-lp.png"
        path="/bside/consultoria-ia"
      />
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <meta
          name="keywords"
          content="consultoria de precificação, precificação com IA, análise de preços, precificação inteligente, consultor de precificação online, definir preço ideal, precificação para e-commerce, Maringá, Brasil"
        />
        <meta name="geo.region" content="BR-PR" />
        <meta name="geo.placename" content="Maringá" />
      </Head>
      <ConsultoriaIA />
      <OutrosServicos atual="/bside/consultoria-ia" escuro />
    </>
  );
}
