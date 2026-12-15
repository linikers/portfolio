import { useState } from "react";
import {
  Container,
  Typography,
  Box,
  Button,
  Grid2 as Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import BsideSeo from "@/components/bside/Seo";
import OutrosServicos from "@/components/bside/OutrosServicos";
import Head from "next/head";
import { servico } from "@/data/servicos";

const WHATSAPP = `https://wa.me/5544991528386?text=${encodeURIComponent(
  "Quero o CRM de WhatsApp com IA no meu negócio"
)}`;

const plano = servico("crm-whatsapp");

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://linikers.cloud/bside/crm#app",
  url: "https://linikers.cloud/bside/crm",
  publisher: { "@id": "https://linikers.cloud/#bside" },
  name: "CRM de WhatsApp com IA — Bside",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "CRM de WhatsApp com atendimento por IA, funil de vendas, cobrança Pix e relatórios. A Márcia atende, qualifica e leva até o fechamento.",
  offers: {
    "@type": "Offer",
    name: "CRM WhatsApp",
    price: String(plano.preco),
    priceCurrency: "BRL",
  },
  areaServed: [{ "@type": "City", name: "Maringá" }, { "@type": "State", name: "Paraná" }],
};

const sectionLabel = { fontFamily: "inherit", fontSize: "0.6rem", letterSpacing: "4px", color: "var(--accent)", textTransform: "uppercase", mb: 1.5 };
const sectionTitle = { fontWeight: 700, mb: 1.5, color: "var(--text)", fontSize: { xs: "1.7rem", md: "2.2rem" }, lineHeight: 1.2 };
const sectionSub = { color: "var(--muted)", maxWidth: 620, mb: 5, lineHeight: 1.7 };
const card = { border: "1px solid var(--border)", background: "var(--surface)", height: "100%" };
const tag = { display: "inline-block", fontFamily: "inherit", fontSize: "0.55rem", letterSpacing: "2px", textTransform: "uppercase", px: 1, py: 0.3, border: "1px solid var(--border)", color: "var(--muted)" };
const chip = { display: "inline-block", fontFamily: "inherit", fontSize: "0.6rem", px: 1, py: 0.4, border: "1px solid var(--border)", color: "var(--muted)", background: "var(--surface)" };

/* Demonstração interativa: cada clique avança a negociação no funil. */
const PASSOS_DEMO = [
  { etapa: "Novo", msg: null, nota: "Etapa 1 de 4 · Márcia respondeu em 40s" },
  { etapa: "Em contato", msg: { hora: "14:05", texto: "Separei uma prévia do painel com o seu segmento. Posso te mandar por aqui?" }, nota: "Etapa 2 de 4 · qualificado pela Márcia" },
  { etapa: "Orçamento enviado", msg: { hora: "14:12", texto: "Link de pagamento Pix gerado. O funil já registrou a proposta com data de retorno." }, nota: "Etapa 3 de 4 · proposta registrada no contato" },
  { etapa: "Fechado", msg: { hora: "14:20", texto: "Pagamento confirmado. Contato movido para Fechado e o plano ativado." }, nota: "Etapa 4 de 4 · fechado no Pix" },
];

const MSGS_INICIAIS = [
  { quem: "lead", hora: "14:02", texto: "Oi, quero um site pra pousada. Quanto fica?" },
  { quem: "bot", hora: "14:03", texto: "Até 4 chalés, com SEO local e Google no 1º ano, R$ 1.497. Quantos chalés são?" },
];

export default function CRM() {
  const [passo, setPasso] = useState(0);
  const [msgs, setMsgs] = useState(MSGS_INICIAIS);

  function avancar() {
    if (passo >= PASSOS_DEMO.length - 1) {
      setPasso(0);
      setMsgs(MSGS_INICIAIS);
      return;
    }
    const novo = passo + 1;
    const m = PASSOS_DEMO[novo].msg;
    if (m) setMsgs((atual) => [...atual, { quem: "bot", hora: m.hora, texto: m.texto }]);
    setPasso(novo);
  }

  return (
    <>
      <BsideSeo
        title="CRM de WhatsApp com IA | Bside Digital Studio"
        description="CRM de WhatsApp com IA, funil de vendas, cobrança Pix e relatórios. A Márcia atende seu lead, qualifica e leva até o fechamento. Sem planilha, a partir de R$ 100/mês."
        ogImage="/bside/og-lp.png"
        path="/bside/crm"
      />
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <meta
          name="keywords"
          content="CRM WhatsApp, atendimento automático WhatsApp, funil de vendas, IA para vendas, cobrança Pix, CRM Maringá"
        />
      </Head>

      {/* Hero */}
      <Box sx={{ background: "var(--bg)", borderBottom: "4px solid var(--accent)", py: { xs: 7, md: 11 }, overflow: "hidden" }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 7 }} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={{ ...tag, mb: 3 }}>◆ CRM WHATSAPP</Typography>
              <Typography
                variant="h1"
                sx={{ fontWeight: 700, color: "var(--text)", fontSize: { xs: "2rem", md: "3.1rem" }, lineHeight: 1.05, letterSpacing: -1.5, mb: 2 }}
              >
                Pare de perder orçamento no WhatsApp.
                <Box component="span" sx={{ display: "block", color: "var(--accent)" }}>
                  A Márcia responde e o funil anda.
                </Box>
              </Typography>
              <Typography sx={{ color: "var(--muted)", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: 520, mb: 3 }}>
                Seu número vira um CRM: a IA atende na hora, qualifica, registra o estágio da
                negociação e lembra quem precisa de retorno. Você vê quem está esperando e quem
                está fechando.
              </Typography>
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 3 }}>
                <Button
                  variant="contained"
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ background: "var(--accent)", color: "var(--accent-contrast)", fontFamily: "inherit", fontWeight: 600, px: 3.5, py: 1.4 }}
                >
                  QUERO UMA DEMONSTRAÇÃO →
                </Button>
                <Button
                  variant="outlined"
                  href="#como-funciona"
                  sx={{ borderColor: "var(--border)", color: "var(--text)", fontFamily: "inherit", fontWeight: 600, px: 3.5, py: 1.4 }}
                >
                  VER FUNCIONANDO
                </Button>
              </Box>
              <Typography sx={{ fontFamily: "inherit", fontSize: "0.7rem", color: "var(--muted)", letterSpacing: 0.5 }}>
                Ativação acompanhada · roda no seu número · sem planilha
              </Typography>
            </Grid>

            {/* Painel de atendimento (dados de exemplo) */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ border: "1px solid var(--border)", background: "var(--surface)", p: { xs: 2, md: 2.5 } }}>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2, pb: 1.5, borderBottom: "1px solid var(--border)" }}>
                  <Typography sx={{ fontFamily: "monospace", fontSize: "0.65rem", color: "var(--text)", letterSpacing: 1 }}>
                    crm · atendimento
                  </Typography>
                  <Typography sx={{ fontFamily: "monospace", fontSize: "0.6rem", color: "var(--accent)" }}>● ao vivo</Typography>
                </Box>

                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1.25fr 0.75fr" }, gap: 1.5 }}>
                  {/* conversa */}
                  <Box sx={{ border: "1px solid var(--border)", background: "var(--surface-2)", p: 1.5 }}>
                    <Typography sx={{ fontSize: "0.52rem", letterSpacing: 1.5, color: "var(--muted)", textTransform: "uppercase", mb: 1 }}>
                      Conversa · pousada com 4 chalés
                    </Typography>
                    <Box sx={{ display: "grid", gap: 0.8 }}>
                      <Box sx={{ background: "var(--surface)", border: "1px solid var(--border)", p: 1 }}>
                        <Typography sx={{ fontSize: "0.55rem", color: "var(--muted)", mb: 0.3 }}>Lead · 14:02</Typography>
                        <Typography sx={{ fontSize: "0.74rem", color: "var(--text)" }}>Oi, quero um site pra pousada. Quanto fica?</Typography>
                      </Box>
                      <Box sx={{ background: "var(--accent)", p: 1, justifySelf: "end", maxWidth: "92%" }}>
                        <Typography sx={{ fontSize: "0.55rem", color: "var(--accent-contrast)", opacity: 0.75, mb: 0.3 }}>Márcia · 14:03</Typography>
                        <Typography sx={{ fontSize: "0.74rem", color: "var(--accent-contrast)" }}>Até 4 chalés, com SEO local e Google no 1º ano, R$ 1.497. Quantos chalés são?</Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: "flex", gap: 0.75, mt: 1.2, flexWrap: "wrap" }}>
                      <Box sx={{ ...chip, borderColor: "var(--accent-2)", color: "var(--accent-2)" }}>respondido em 40s</Box>
                      <Box sx={chip}>via IA</Box>
                    </Box>
                  </Box>

                  {/* funil */}
                  <Box sx={{ border: "1px solid var(--border)", background: "var(--surface-2)", p: 1.5 }}>
                    <Typography sx={{ fontSize: "0.52rem", letterSpacing: 1.5, color: "var(--muted)", textTransform: "uppercase", mb: 1 }}>
                      Funil
                    </Typography>
                    {[
                      { l: "Novo", n: "14", destaque: false, ganho: false },
                      { l: "Em contato", n: "9", destaque: false, ganho: false },
                      { l: "Orçamento enviado", n: "4", destaque: true, ganho: false },
                      { l: "Fechado", n: "1", destaque: false, ganho: true },
                    ].map((f) => (
                      <Box
                        key={f.l}
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          border: "1px solid",
                          borderColor: f.ganho ? "var(--accent)" : f.destaque ? "var(--accent)" : "var(--border)",
                          background: f.ganho ? "var(--accent)" : "var(--surface)",
                          color: f.ganho ? "#fff" : f.destaque ? "var(--text)" : "var(--muted)",
                          fontWeight: f.destaque ? 600 : 400,
                          px: 1,
                          py: 0.6,
                          mb: 0.6,
                          fontSize: "0.7rem",
                        }}
                      >
                        <span>{f.l}</span>
                        <Box component="b" sx={{ fontFamily: "monospace", fontSize: "0.82rem", color: f.ganho ? "#fff" : "var(--accent)" }}>{f.n}</Box>
                      </Box>
                    ))}
                    <Typography sx={{ fontSize: "0.62rem", color: "var(--accent)", border: "1px dashed var(--border)", background: "var(--surface)", p: 0.8, mt: 0.5 }}>
                      🔔 2 leads esperando retorno
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, mt: 2, pt: 1.6, borderTop: "1px solid var(--border)" }}>
                  {[
                    { n: "12", l: "leads hoje" },
                    { n: "4", l: "em proposta" },
                    { n: "1", l: "fechado" },
                  ].map((m) => (
                    <Box key={m.l} sx={{ textAlign: "center" }}>
                      <Typography sx={{ fontFamily: "monospace", fontSize: "1.3rem", color: "var(--accent)", fontWeight: 700 }}>{m.n}</Typography>
                      <Typography sx={{ fontSize: "0.6rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>{m.l}</Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
              <Typography sx={{ fontFamily: "inherit", fontSize: "0.55rem", color: "var(--muted)", letterSpacing: 1, textAlign: "center", mt: 1.5 }}>
                painel do CRM · dados de exemplo
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Demo interativa */}
      <Box sx={{ py: { xs: 6, md: 9 }, borderBottom: "1px solid var(--border)" }} id="como-funciona">
        <Container maxWidth="lg">
          <Typography sx={sectionLabel}>◆ veja funcionando</Typography>
          <Typography variant="h2" sx={sectionTitle}>
            O lead chega, a Márcia responde e o{" "}
            <Box component="span" sx={{ color: "var(--accent)" }}>estágio muda sozinho</Box>.
          </Typography>
          <Typography sx={sectionSub}>
            Clique em “Ver a Márcia em ação” para acompanhar o caminho de uma negociação dentro do CRM — é uma simulação com dados de exemplo.
          </Typography>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" }, border: "1px solid var(--border)", background: "var(--surface)" }}>
            {/* conversa */}
            <Box sx={{ p: 2.5, borderRight: { xs: 0, md: "1px solid var(--border)" }, borderBottom: { xs: "1px solid var(--border)", md: 0 } }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border)", pb: 1.2, mb: 1.8 }}>
                <Typography sx={{ fontFamily: "monospace", fontSize: "0.65rem", letterSpacing: 1 }}>whatsapp · atendimento</Typography>
                <Typography sx={{ fontFamily: "monospace", fontSize: "0.6rem", color: "var(--accent)" }}>● online</Typography>
              </Box>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1, minHeight: 230 }}>
                {msgs.map((m, i) => (
                  <Box
                    key={i}
                    sx={{
                      maxWidth: "88%",
                      p: 1.3,
                      border: m.quem === "bot" ? "1px solid var(--accent)" : "1px solid var(--border)",
                      background: m.quem === "bot" ? "var(--accent)" : "var(--surface)",
                      color: m.quem === "bot" ? "var(--accent-contrast)" : "var(--text)",
                      alignSelf: m.quem === "bot" ? "flex-end" : "flex-start",
                    }}
                  >
                    <Typography sx={{ fontSize: "0.62rem", opacity: m.quem === "bot" ? 0.75 : 1, color: m.quem === "bot" ? "var(--accent-contrast)" : "var(--muted)", mb: 0.3 }}>
                      {m.quem === "bot" ? `Márcia · ${m.hora}` : `Lead · ${m.hora}`}
                    </Typography>
                    <Typography sx={{ fontSize: "0.8rem" }}>{m.texto}</Typography>
                  </Box>
                ))}
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mt: 1.6, flexWrap: "wrap" }}>
                <Button
                  variant="contained"
                  size="small"
                  onClick={avancar}
                  sx={{ background: "var(--accent)", color: "var(--accent-contrast)", fontFamily: "inherit", fontWeight: 600, fontSize: "0.72rem", px: 2, py: 1 }}
                >
                  {passo >= PASSOS_DEMO.length - 1 ? "↺ REINICIAR" : passo === 0 ? "VER A MÁRCIA EM AÇÃO →" : "AVANÇAR ETAPA →"}
                </Button>
                <Typography sx={{ fontSize: "0.66rem", color: "var(--muted)" }}>{PASSOS_DEMO[passo].nota}</Typography>
              </Box>
            </Box>

            {/* funil */}
            <Box sx={{ p: 2.5, background: "var(--surface-2)" }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border)", pb: 1.2, mb: 1.8 }}>
                <Typography sx={{ fontFamily: "monospace", fontSize: "0.65rem", letterSpacing: 1 }}>funil · distribuição</Typography>
                <Typography sx={{ fontFamily: "monospace", fontSize: "0.6rem", color: "var(--accent)", textTransform: "uppercase" }}>
                  {PASSOS_DEMO[passo].etapa}
                </Typography>
              </Box>
              <Box sx={{ display: "grid", gap: 0.8, mb: 2 }}>
                {PASSOS_DEMO.map((p, i) => (
                  <Box
                    key={p.etapa}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.2,
                      px: 1.2,
                      py: 1,
                      border: "1px solid",
                      borderColor: i === passo ? "var(--accent)" : "var(--border)",
                      background: "var(--surface)",
                      color: i <= passo ? "var(--text)" : "var(--muted)",
                      fontWeight: i === passo ? 600 : 400,
                      fontSize: "0.78rem",
                    }}
                  >
                    <Box component="b" sx={{ fontFamily: "monospace", fontSize: "0.66rem", color: i === passo ? "var(--accent)" : "var(--muted)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </Box>
                    {p.etapa}
                    {i < passo && <Box component="span" sx={{ ml: "auto", color: "var(--accent-2)", fontWeight: 700 }}>✓</Box>}
                  </Box>
                ))}
              </Box>
              <Typography sx={{ fontSize: "0.68rem", color: "var(--muted)" }}>
                Cada avanço grava no contato: quem falou, o que foi enviado, o próximo passo e quando retomar.
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Foto */}
      <Box component="figure" sx={{ m: 0, borderBottom: "1px solid var(--border)" }}>
        <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
          <Box
            component="img"
            src="/bside/fotos/crm-pousada.jpg"
            alt="Dona de uma pousada respondendo no celular atrás do balcão"
            loading="lazy"
            width={1024}
            height={768}
            sx={{ display: "block", width: "100%", height: "auto", border: "1px solid var(--border)" }}
          />
          <Typography component="figcaption" sx={{ fontSize: "0.8rem", color: "var(--muted)", mt: 1.5 }}>
            Quem responde primeiro vende. O CRM organiza o que já acontece no balcão — e avisa
            quando alguém está esperando resposta.
          </Typography>
        </Container>
      </Box>

      {/* Dor */}
      <Box sx={{ py: { xs: 6, md: 9 }, background: "var(--surface-2)", borderBottom: "1px solid var(--border)" }}>
        <Container maxWidth="lg">
          <Typography sx={sectionLabel}>◆ o problema</Typography>
          <Typography variant="h2" sx={sectionTitle}>
            O lead chega. E some no <Box component="span" sx={{ color: "var(--accent)" }}>meio do caminho</Box>.
          </Typography>
          <Typography sx={{ ...sectionSub, mb: 4 }}>
            Não é falta de anúncio. É falta de um lugar onde a conversa, o funil e o próximo passo vivam juntos.
          </Typography>
          <Grid container spacing={2.5}>
            {[
              { icon: "⏳", t: "Resposta que chega tarde", d: "O lead escreve às 21h, alguém vê no dia seguinte e ele já falou com o concorrente." },
              { icon: "🗂️", t: "Funil na planilha", d: "Quem está em proposta, quem sumiu, quem fechou. Ninguém sabe sem abrir três lugares." },
              { icon: "💸", t: "Fechamento no improviso", d: "Preço copiado errado, Pix combinado no áudio e nenhum registro do que foi vendido." },
            ].map((p) => (
              <Grid size={{ xs: 12, md: 4 }} key={p.t}>
                <Box sx={{ ...card, p: 3, background: "var(--surface)" }}>
                  <Typography sx={{ fontSize: "1.6rem", mb: 1.5 }}>{p.icon}</Typography>
                  <Typography sx={{ fontWeight: 600, color: "var(--text)", mb: 1 }}>{p.t}</Typography>
                  <Typography sx={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.6 }}>{p.d}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Módulos */}
      <Box sx={{ py: { xs: 6, md: 9 }, borderBottom: "1px solid var(--border)" }}>
        <Container maxWidth="lg">
          <Typography sx={sectionLabel}>◆ o que tem dentro</Typography>
          <Typography variant="h2" sx={sectionTitle}>
            Um CRM que <Box component="span" sx={{ color: "var(--accent)" }}>conversa</Box>.
          </Typography>
          <Typography sx={sectionSub}>Seis peças que fazem o atendimento virar venda, sem trocar de ferramenta.</Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }, gap: "2px", background: "var(--border)", border: "1px solid var(--border)" }}>
            {[
              { i: "💬", t: "Caixa de entrada", d: "Todas as conversas do WhatsApp num lugar, com histórico, etiqueta e responsável." },
              { i: "📋", t: "Funil de vendas", d: "Kanban de novo a fechado. O estágio anda com a conversa, não com a memória de alguém." },
              { i: "🤖", t: "IA vendedora", d: "A Márcia responde com o preço da tabela, qualifica e pede o próximo passo. Sem inventar desconto." },
              { i: "💳", t: "Cobrança Pix", d: "Gera o link de pagamento e registra o que foi pago, no contato e no funil." },
              { i: "📈", t: "Relatórios", d: "Quanto entrou, quanto fechou, onde travou. Por origem, por etapa e por período." },
              { i: "🔔", t: "Alerta de espera", d: "Lead que falou e ninguém respondeu aparece na fila. Antes de virar reclamação." },
            ].map((m) => (
              <Box key={m.t} sx={{ background: "var(--surface)", p: 3.5 }}>
                <Typography sx={{ fontSize: "1.4rem", mb: 1 }}>{m.i}</Typography>
                <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: "var(--text)", mb: 0.75 }}>{m.t}</Typography>
                <Typography sx={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.6 }}>{m.d}</Typography>
              </Box>
            ))}
          </Box>
          <Typography sx={{ fontSize: "0.78rem", color: "var(--muted)", mt: 3 }}>Conecta com o que você já usa:</Typography>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1.2 }}>
            {["WhatsApp Cloud API", "Pix", "Formulários e leads do seu site", "API / webhook"].map((i) => (
              <Box key={i} sx={chip}>{i}</Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Como funciona */}
      <Box sx={{ py: { xs: 6, md: 9 }, background: "var(--surface-2)", borderBottom: "1px solid var(--border)" }}>
        <Container maxWidth="lg">
          <Typography sx={sectionLabel}>◆ como funciona</Typography>
          <Typography variant="h2" sx={sectionTitle}>
            Do primeiro <Box component="span" sx={{ color: "var(--accent)" }}>oi</Box> ao Pix.
          </Typography>
          <Typography sx={sectionSub}>Quatro passos. O mesmo número que já está no seu cartão.</Typography>
          <Grid container spacing={2.5}>
            {[
              { n: "01", t: "Conecta o número", d: "O WhatsApp que o cliente já conhece. Histórico e etiquetas entram no CRM." },
              { n: "02", t: "A Márcia atende", d: "Responde na hora, entende a dor, mostra o serviço e qualifica. Você acompanha no painel." },
              { n: "03", t: "O funil anda", d: "Cada conversa atualiza o estágio. Lead parado aparece no alerta de espera." },
              { n: "04", t: "Fecha no Pix", d: "O link de pagamento sai na conversa e o fechamento fica registrado no contato." },
            ].map((s) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={s.n}>
                <Box sx={{ ...card, p: 3 }}>
                  <Typography sx={{ fontFamily: "inherit", fontSize: "2rem", fontWeight: 700, color: "var(--accent)", opacity: 0.3, lineHeight: 1, mb: 1 }}>{s.n}</Typography>
                  <Typography sx={{ fontWeight: 600, color: "var(--text)", mb: 0.75 }}>{s.t}</Typography>
                  <Typography sx={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.6 }}>{s.d}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Oferta */}
      <Box sx={{ py: { xs: 6, md: 9 }, background: "var(--bg)", borderBottom: "1px solid var(--border)" }} id="preco">
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="stretch">
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography sx={sectionLabel}>◆ o que está incluso</Typography>
              <Typography variant="h2" sx={sectionTitle}>
                Implantação <Box component="span" sx={{ color: "var(--accent)" }}>acompanhada</Box>.
              </Typography>
              <Typography sx={{ ...sectionSub, mb: 3 }}>
                Não é só liberar um painel. O número, a persona, a tabela de preços e o funil entram configurados.
              </Typography>
              <Grid container spacing={1}>
                {[
                  "Número de WhatsApp conectado e testado",
                  "Persona da Márcia com a sua tabela de preços",
                  "Funil e etiquetas do seu processo",
                  "Link de pagamento Pix",
                  "Painel de atendimento e relatórios",
                  "Treinamento do time (1 hora)",
                ].map((item) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={item}>
                    <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start", p: 1.5, border: "1px solid var(--border)", background: "var(--surface)" }}>
                      <Typography sx={{ color: "var(--accent)", fontWeight: 700 }}>✓</Typography>
                      <Typography sx={{ fontSize: "0.82rem", color: "var(--text)" }}>{item}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Card sx={{ ...card, height: "100%" }}>
                <CardContent sx={{ p: 4 }}>
                  <Typography sx={{ ...tag, mb: 2 }}>◆ CRM WHATSAPP</Typography>
                  <Typography sx={{ fontFamily: "inherit", fontSize: "0.8rem", color: "var(--muted)" }}>a partir de</Typography>
                  <Typography sx={{ fontFamily: "inherit", fontSize: "2.6rem", fontWeight: 700, color: "var(--text)", lineHeight: 1.1 }}>
                    R$ {plano.preco}
                    <Box component="span" sx={{ fontSize: "1rem", fontWeight: 400, color: "var(--muted)" }}>/mês</Box>
                  </Typography>
                  <Typography sx={{ fontSize: "0.8rem", color: "var(--muted)", mt: 1, mb: 2 }}>
                    Sem taxa de implantação. Números ou usuários além do previsto são combinados na proposta.
                  </Typography>
                  <List dense sx={{ mb: 2 }}>
                    {["Atendimento com IA", "Funil e alerta de espera", "Pix e relatórios", "Suporte com quem opera"].map((l) => (
                      <ListItem key={l} sx={{ px: 0, py: 0.4 }}>
                        <ListItemText primary={l} primaryTypographyProps={{ fontSize: "0.82rem", color: "var(--text)" }} />
                      </ListItem>
                    ))}
                  </List>
                  <Button
                    fullWidth
                    variant="contained"
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ background: "var(--accent)", color: "var(--accent-contrast)", fontFamily: "inherit", fontWeight: 600, py: 1.3 }}
                  >
                    QUERO UMA DEMONSTRAÇÃO →
                  </Button>
                  <Typography sx={{ fontSize: "0.65rem", color: "var(--muted)", textAlign: "center", mt: 1.5 }}>
                    resposta no mesmo dia útil
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* FAQ */}
      <Box sx={{ py: { xs: 6, md: 9 }, borderBottom: "1px solid var(--border)" }} id="faq">
        <Container maxWidth="md">
          <Typography sx={sectionLabel}>◆ perguntas</Typography>
          <Typography variant="h2" sx={{ ...sectionTitle, mb: 3 }}>
            O que todo mundo <Box component="span" sx={{ color: "var(--accent)" }}>pergunta</Box>.
          </Typography>
          {[
            { q: "A IA responde sozinha o tempo todo?", a: "Ela responde o que é simples: saudação, preço da tabela, prazo, dúvida. O que foge da tabela (desconto acima do limite, permuta, condição especial) vai para você decidir. Você vê tudo no painel." },
            { q: "Preciso trocar meu número?", a: "Não. O CRM conecta no número que você já usa. O cliente não percebe mudança." },
            { q: "Quanto tempo leva para ativar?", a: "A conexão do número, a tabela de preços e o funil ficam prontos no período combinado na contratação, com acompanhamento. O número novo nunca fica no ar sem teste." },
            { q: "E se eu já tiver um CRM?", a: "A implantação importa a base e configura o funil. Se o seu CRM atual não conversa com o WhatsApp, o atendimento fica aqui e a venda também." },
            { q: "Serve para qual tipo de negócio?", a: "Negócio que vende pelo WhatsApp: pousada, salão, oficina, loja, clínica, prestador de serviço. O que muda é a persona e a tabela; o fluxo é o mesmo." },
            { q: "Como funciona a cobrança?", a: "R$ 100 por mês, sem taxa de implantação. Números ou usuários além do previsto são combinados na proposta antes de começar." },
          ].map((f) => (
            <Accordion key={f.q} disableGutters elevation={0} sx={{ background: "transparent", borderTop: "1px solid var(--border)", "&::before": { display: "none" } }}>
              <AccordionSummary
                expandIcon={<Box component="span" sx={{ color: "var(--accent)", fontFamily: "monospace", fontSize: "1rem" }}>+</Box>}
                sx={{ px: 0, "& .MuiAccordionSummary-content": { my: 2 } }}
              >
                <Typography sx={{ fontWeight: 600, color: "var(--text)", fontSize: "0.95rem" }}>{f.q}</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 0, pt: 0 }}>
                <Typography sx={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.7 }}>{f.a}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Container>
      </Box>

      {/* CTA final */}
      <Box sx={{ py: { xs: 8, md: 10 }, background: "var(--bg)", textAlign: "center", borderBottom: "4px solid var(--accent)" }}>
        <Container maxWidth="md">
          <Typography variant="h2" sx={{ fontWeight: 700, color: "var(--text)", mb: 2, fontSize: { xs: "1.8rem", md: "2.4rem" } }}>
            O próximo lead pode ser o <Box component="span" sx={{ color: "var(--accent)" }}>que fecha</Box>.
          </Typography>
          <Typography sx={{ color: "var(--muted)", mb: 4, maxWidth: 520, mx: "auto" }}>
            Coloque o CRM no seu número e veja a conversa virar funil. A Márcia atende; você decide o que foge da tabela.
          </Typography>
          <Button
            variant="contained"
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ background: "var(--accent)", color: "var(--accent-contrast)", fontFamily: "inherit", fontWeight: 700, px: 4, py: 1.6 }}
          >
            QUERO UMA DEMONSTRAÇÃO →
          </Button>
          <Typography sx={{ fontFamily: "inherit", fontSize: "0.68rem", color: "var(--muted)", mt: 2 }}>
            resposta no mesmo dia útil
          </Typography>
        </Container>
      </Box>
      <OutrosServicos atual="/bside/crm" />
    </>
  );
}
