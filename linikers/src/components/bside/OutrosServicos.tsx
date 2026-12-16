import type { CSSProperties } from "react";
import Head from "next/head";
import Link from "next/link";

/**
 * Bloco "Outros serviços da Bside" no rodapé das LPs: link building interno do
 * cluster (cada LP aponta para as irmãs e para o hub /bside) + BreadcrumbList
 * (Início › Bside › Serviço). Estilo em CSS vars para servir tanto as LPs em
 * MUI quanto as páginas novas em /bside.
 */
export const SERVICOS_BSIDE = [
  { href: "/bside/criacao-de-sites", nome: "Criação de sites", rotulo: "Criação de sites em Maringá" },
  { href: "/bside/ecommerce-maringa", nome: "Loja virtual", rotulo: "Loja virtual com PIX e painel" },
  { href: "/bside/consultoria-ia", nome: "Consultoria de IA", rotulo: "Consultoria de precificação com IA" },
  { href: "/bside/crm", nome: "CRM de WhatsApp", rotulo: "CRM de WhatsApp com IA" },
  { href: "/bside/marketing-os", nome: "Marketing OS", rotulo: "Marketing OS: campanhas, leads e IA" },
  { href: "/bside/agendamento-online", nome: "Agendamento online", rotulo: "Agendamento online" },
  { href: "/bside/cardapio-digital", nome: "Cardápio digital", rotulo: "Cardápio digital para delivery" },
  { href: "/bside/nota-fiscal", nome: "Conferência de nota fiscal", rotulo: "Conferência de NF-e, NFS-e e CT-e" },
];

export default function OutrosServicos({ atual, escuro = false }: { atual: string; escuro?: boolean }) {
  const ehHub = atual === "/bside";
  const atualInfo = SERVICOS_BSIDE.find((s) => s.href === atual);
  const outros = SERVICOS_BSIDE.filter((s) => s.href !== atual);

  const crumbs = [
    { "@type": "ListItem", position: 1, name: "Início", item: "https://linikers.cloud/" },
    { "@type": "ListItem", position: 2, name: "Bside Digital Studio", item: "https://linikers.cloud/bside" },
  ];
  if (atualInfo) {
    crumbs.push({
      "@type": "ListItem",
      position: 3,
      name: atualInfo.nome,
      item: `https://linikers.cloud${atualInfo.href}`,
    });
  }
  const breadcrumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs };

  return (
    <section
      aria-label="Outros serviços da Bside"
      style={{
        borderTop: "1px solid var(--border)",
        padding: "36px 24px 52px",
        maxWidth: 1200,
        margin: "0 auto",
        ...(escuro
          ? ({ "--border": "#252628", "--text": "#ffffff", "--accent": "#ed0d3e" } as CSSProperties)
          : {}),
      }}
    >
      {atualInfo ? (
        <Head>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
          />
        </Head>
      ) : null}
      <p
        style={{
          fontFamily: "inherit",
          fontSize: "0.6rem",
          letterSpacing: "4px",
          textTransform: "uppercase",
          color: "var(--accent)",
          margin: "0 0 8px",
        }}
      >
        Outros serviços da Bside
      </p>
      <h2 style={{ fontFamily: "inherit", fontWeight: 700, fontSize: "1.3rem", color: "var(--text)", margin: "0 0 16px" }}>
        {ehHub ? "Páginas de cada serviço" : "Também fazemos"}
      </h2>
      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px", display: "grid", gap: 8 }}>
        {outros.map((s) => (
          <li key={s.href} style={{ fontFamily: "inherit", fontSize: "0.95rem" }}>
            <Link
              href={s.href}
              style={{ color: "var(--accent)", textDecoration: "underline", textUnderlineOffset: 3 }}
            >
              {s.rotulo}
            </Link>
          </li>
        ))}
      </ul>
      {!ehHub ? (
        <Link
          href="/bside"
          style={{ fontFamily: "inherit", fontSize: "0.9rem", fontWeight: 600, color: "var(--text)", textDecoration: "none" }}
        >
          Ver todos os serviços da Bside →
        </Link>
      ) : null}
    </section>
  );
}
