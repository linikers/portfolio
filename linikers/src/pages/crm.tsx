import { Container, Typography, Box, Button, Grid2 as Grid, Card, CardContent, List, ListItem, ListItemText } from "@mui/material";
import SEO from "@/components/SEO";
import Head from "next/head";
import { servico } from "@/data/servicos";

const WHATSAPP = `https://wa.me/5544991528386?text=${encodeURIComponent(
  "Quero o CRM de WhatsApp com IA no meu negócio"
)}`;

const plano = servico("marketing-os-pro");

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "CRM de WhatsApp com IA — Bside",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "CRM de WhatsApp com atendimento por IA, funil de vendas, cobrança Pix e relatórios. A Márcia atende, qualifica e leva até o fechamento.",
  offers: {
    "@type": "Offer",
    name: "CRM Pro",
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

export default function CRM() {
  return (
    <>
      <SEO
        title="CRM de WhatsApp com IA — atenda, qualifique e feche"
        description="CRM de WhatsApp com IA, funil de vendas, cobrança Pix e relatórios. A Márcia atende seu lead, qualifica e leva até o fechamento. Sem planilha e sem mensalidade por usuário."
        ogImage="/profileImg.jpg"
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
          <Grid container spacing={{ xs: 4, md: 7 }} alignItems="flex-start">
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography sx={{ ...tag, mb: 3 }}>◆ CRM WHATSAPP</Typography>
              <Typography
                variant="h1"
                sx={{ fontWeight: 700, color: "var(--text)", fontSize: { xs: "2rem", md: "3.4rem" }, lineHeight: 1.05, letterSpacing: -1.5, mb: 2 }}
              >
                Seu WhatsApp vira CRM.
                <Box component="span" sx={{ display: "block", color: "var(--accent)" }}>
                  A Márcia atende e o funil anda.
                </Box>
              </Typography>
              <Typography sx={{ color: "var(--muted)", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: 520, mb: 3 }}>
                Atendimento, funil, IA e Pix no mesmo lugar. O lead que escreve não fica esperando:
                a Márcia responde, qualifica e leva até o fechamento. Você entra nas decisões que
                fogem da tabela.
              </Typography>
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 3 }}>
                <Button
                  variant="contained"
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ background: "var(--accent)", color: "var(--accent-contrast)", fontFamily: "inherit", fontWeight: 600, px: 3.5, py: 1.4 }}
                >
                  QUERO NO MEU NEGÓCIO →
                </Button>
                <Button
                  variant="outlined"
                  href="#como-funciona"
                  sx={{ borderColor: "var(--border)", color: "var(--text)", fontFamily: "inherit", fontWeight: 600, px: 3.5, py: 1.4 }}
                >
                  COMO FUNCIONA
                </Button>
              </Box>
              <Typography sx={{ fontFamily: "inherit", fontSize: "0.7rem", color: "var(--muted)", letterSpacing: 0.5 }}>
                Ativação acompanhada · roda no seu número · sem planilha
              </Typography>
            </Grid>

            {/* Mock do produto */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ border: "1px solid var(--border)", background: "var(--surface-2)", p: { xs: 2, md: 3 } }}>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2, pb: 1.5, borderBottom: "1px solid var(--border)" }}>
                  <Typography sx={{ fontFamily: "monospace", fontSize: "0.65rem", color: "var(--text)", letterSpacing: 1 }}>
                    whatsapp · atendimento
                  </Typography>
                  <Typography sx={{ fontFamily: "monospace", fontSize: "0.6rem", color: "var(--accent)" }}>● online</Typography>
                </Box>

                <Box sx={{ display: "grid", gap: 1.2 }}>
                  <Box sx={{ justifySelf: "start", maxWidth: "88%", background: "var(--surface)", border: "1px solid var(--border)", p: 1.4 }}>
                    <Typography sx={{ fontSize: "0.72rem", color: "var(--muted)", mb: 0.4 }}>Lead · 14:02</Typography>
                    <Typography sx={{ fontSize: "0.82rem", color: "var(--text)" }}>
                      Oi, vi a página de vocês. Quanto fica um site pra minha pousada?
                    </Typography>
                  </Box>
                  <Box sx={{ justifySelf: "end", maxWidth: "88%", background: "var(--accent)", p: 1.4 }}>
                    <Typography sx={{ fontSize: "0.72rem", color: "var(--accent-contrast)", mb: 0.4, opacity: 0.75 }}>Márcia · 14:03</Typography>
                    <Typography sx={{ fontSize: "0.82rem", color: "var(--accent-contrast)" }}>
                      Depende de quantos chalés. Até 4 acomodações com SEO local e Google fica R$ 1.497.
                      Quantos chalés vocês têm?
                    </Typography>
                  </Box>
                  <Box sx={{ justifySelf: "start", maxWidth: "88%", background: "var(--surface)", border: "1px solid var(--border)", p: 1.4 }}>
                    <Typography sx={{ fontSize: "0.72rem", color: "var(--muted)", mb: 0.4 }}>Lead · 14:04</Typography>
                    <Typography sx={{ fontSize: "0.82rem", color: "var(--text)" }}>Temos 3. E o site sai em quanto tempo?</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, mt: 2.5, pt: 2, borderTop: "1px solid var(--border)" }}>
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
                exemplo de conversa · painel real
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Dor */}
      <Box sx={{ py: { xs: 6, md: 9 }, borderBottom: "1px solid var(--border)" }}>
        <Container maxWidth="lg">
          <Typography sx={sectionLabel}>◆ o problema</Typography>
          <Typography variant="h2" sx={sectionTitle}>
            O lead chega. E some no <Box component="span" sx={{ color: "var(--accent)" }}>meio do caminho</Box>.
          </Typography>
          <Typography sx={sectionSub}>
            Não é falta de anúncio. É falta de um lugar onde a conversa, o funil e o próximo passo vivam juntos.
          </Typography>
          <Grid container spacing={2.5}>
            {[
              { icon: "⏳", t: "Resposta que chega tarde", d: "O lead escreve às 21h, alguém vê no dia seguinte e ele já falou com o concorrente." },
              { icon: "🗂️", t: "Funil na planilha", d: "Quem está em proposta, quem sumiu, quem fechou. Ninguém sabe sem abrir três lugares." },
              { icon: "💸", t: "Fechamento no improviso", d: "Preço copiado errado, Pix combinado no áudio e nenhum registro do que foi vendido." },
            ].map((p) => (
              <Grid size={{ xs: 12, md: 4 }} key={p.t}>
                <Box sx={{ ...card, p: 3 }}>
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
      <Box sx={{ py: { xs: 6, md: 9 }, background: "var(--surface-2)", borderBottom: "1px solid var(--border)" }}>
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
        </Container>
      </Box>

      {/* Como funciona */}
      <Box sx={{ py: { xs: 6, md: 9 }, borderBottom: "1px solid var(--border)" }} id="como-funciona">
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
      <Box sx={{ py: { xs: 6, md: 9 }, background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="stretch">
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography sx={sectionLabel}>◆ o que está incluso</Typography>
              <Typography variant="h2" sx={sectionTitle}>
                Implantação <Box component="span" sx={{ color: "var(--accent)" }}>acompanhada</Box>.
              </Typography>
              <Typography sx={sectionSub}>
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
                    <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start", p: 1.5, border: "1px solid var(--border)" }}>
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
                  <Typography sx={{ ...tag, mb: 2 }}>◆ CRM PRO</Typography>
                  <Typography sx={{ fontFamily: "inherit", fontSize: "0.8rem", color: "var(--muted)" }}>a partir de</Typography>
                  <Typography sx={{ fontFamily: "inherit", fontSize: "2.6rem", fontWeight: 700, color: "var(--text)", lineHeight: 1.1 }}>
                    R$ {plano.preco}
                    <Box component="span" sx={{ fontSize: "1rem", fontWeight: 400, color: "var(--muted)" }}>/mês</Box>
                  </Typography>
                  <Typography sx={{ fontSize: "0.8rem", color: "var(--muted)", mt: 1, mb: 2 }}>
                    Ativação acompanhada. O valor final depende do volume de números e usuários.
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
                    FALAR SOBRE O CRM →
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

      {/* Prova */}
      <Box sx={{ py: 4, borderBottom: "1px solid var(--border)", background: "var(--surface-2)" }}>
        <Container maxWidth="lg">
          <Grid container spacing={2}>
            {[
              { n: "304", l: "testes automatizados" },
              { n: "10/10", l: "verificações do CRM" },
              { n: "1", l: "número conectado" },
              { n: "0", l: "planilha" },
            ].map((p) => (
              <Grid size={{ xs: 6, md: 3 }} key={p.l}>
                <Box sx={{ textAlign: "center", py: 1 }}>
                  <Typography sx={{ fontFamily: "monospace", fontSize: "1.5rem", fontWeight: 700, color: "var(--accent)" }}>{p.n}</Typography>
                  <Typography sx={{ fontSize: "0.65rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>{p.l}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FAQ */}
      <Box sx={{ py: { xs: 6, md: 9 }, borderBottom: "1px solid var(--border)" }}>
        <Container maxWidth="md">
          <Typography sx={sectionLabel}>◆ perguntas</Typography>
          <Typography variant="h2" sx={{ ...sectionTitle, mb: 3 }}>
            O que todo mundo <Box component="span" sx={{ color: "var(--accent)" }}>pergunta</Box>.
          </Typography>
          {[
            { q: "A IA responde sozinha o tempo todo?", a: "Ela responde o que é simples: saudação, preço da tabela, prazo, dúvida. O que foge da tabela (desconto acima do limite, permuta, condição especial) vai para você decidir. Você vê tudo no painel." },
            { q: "Preciso trocar meu número?", a: "Não. O CRM conecta no número que você já usa. O cliente não percebe mudança." },
            { q: "E se eu já tiver um CRM?", a: "A implantação importa a base e configura o funil. Se o seu CRM atual não conversa com o WhatsApp, o atendimento fica aqui e a venda também." },
            { q: "Serve para qual tipo de negócio?", a: "Negócio que vende pelo WhatsApp: pousada, salão, oficina, loja, clínica, prestador de serviço. O que muda é a persona e a tabela; o fluxo é o mesmo." },
          ].map((f) => (
            <Box key={f.q} sx={{ borderTop: "1px solid var(--border)", py: 2.5 }}>
              <Typography sx={{ fontWeight: 600, color: "var(--text)", mb: 0.75 }}>{f.q}</Typography>
              <Typography sx={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.7 }}>{f.a}</Typography>
            </Box>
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
            QUERO O CRM NO MEU NEGÓCIO →
          </Button>
        </Container>
      </Box>
    </>
  );
}
