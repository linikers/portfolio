"use client";

// src/pages/admin/painel.tsx
// Painel de aprovações e operação: snapshot do que os agentes produzem e do que
// depende de decisão do dono. Sem integração em tempo real — lê um JSON versionado.
import { useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Paper,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  Typography,
} from "@mui/material";
import {
  ArrowForward as ArrowForwardIcon,
  ContentCopy as CopyIcon,
  Instagram as InstagramIcon,
  WarningAmber as WarningIcon,
} from "@mui/icons-material";
import snapshot from "@/data/painel-bside.json";

type Aprovacao = { tipo: string; titulo: string; detalhe: string; acao: string; href: string };
type Agente = { nome: string; area: string; status: string; detalhe: string };

export type PainelProps = {
  geradoEm: string;
  janela: string;
  kpis: { rotulo: string; valor: string; detalhe: string }[];
  aprovacoes: Aprovacao[];
  pousadas: { threads: number; responderam: number; soAutomacao: number; semResposta: number; paradas48h: number; nota: string };
  instagram: { perfil: string; seguidores: number; posts: number; viewsReel: number; origemCrm: number; nota: string };
  agentes: Agente[];
};

const CORES: Record<string, "warning" | "success" | "info" | "error"> = {
  Conteúdo: "warning",
  Prévia: "info",
  Preço: "error",
  Atendimento: "success",
  Conteúdo_: "warning",
};

function Kpi({ rotulo, valor, detalhe, destaque }: { rotulo: string; valor: string; detalhe: string; destaque?: boolean }) {
  return (
    <Card variant="outlined" sx={{ height: "100%" }}>
      <CardContent sx={{ py: 2 }}>
        <Typography sx={{ color: "text.secondary", fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          {rotulo}
        </Typography>
        <Typography sx={{ fontSize: 30, fontWeight: 800, lineHeight: 1.15, color: destaque ? "warning.main" : "text.primary" }}>
          {valor}
        </Typography>
        <Typography sx={{ color: "text.secondary", fontSize: 12.5 }}>{detalhe}</Typography>
      </CardContent>
    </Card>
  );
}

function Barra({ rotulo, valor, total, cor }: { rotulo: string; valor: number; total: number; cor: string }) {
  const pct = total > 0 ? Math.round((valor / total) * 100) : 0;
  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.4 }}>
        <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>{rotulo}</Typography>
        <Typography sx={{ fontSize: 12.5, fontWeight: 700 }}>
          {valor}/{total}
        </Typography>
      </Stack>
      <Box sx={{ height: 6, borderRadius: 99, bgcolor: "action.hover", overflow: "hidden" }}>
        <Box sx={{ width: `${pct}%`, height: "100%", bgcolor: cor }} />
      </Box>
    </Box>
  );
}

function statusColor(status: string): "success" | "warning" | "default" {
  if (status === "Ativo" || status === "Pronto") return "success";
  if (status === "Atenção") return "warning";
  return "default";
}

export default function AdminPainel(props: PainelProps) {
  const [aba, setAba] = useState(0);
  const gerado = useMemo(() => {
    const d = new Date(props.geradoEm);
    return Number.isFinite(d.getTime()) ? d.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }) : props.geradoEm;
  }, [props.geradoEm]);

  return (
    <>
      <Head>
        <title>Painel de aprovações | Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: { xs: 3, md: 5 } }}>
        <Container maxWidth="lg">
          <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", sm: "center" }} spacing={2} sx={{ mb: 2.5 }}>
            <Box>
              <Typography variant="h4" component="h1" sx={{ fontWeight: 800 }}>
                Painel
              </Typography>
              <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
                Aprovações, agentes e operação da Bside. {props.janela}
              </Typography>
            </Box>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              <Button component={Link} href="/admin" variant="text">
                Módulos
              </Button>
              <Button component={Link} href="/admin/visao" variant="text">
                Visão do site
              </Button>
            </Stack>
          </Stack>

          <Box sx={{ display: "grid", gap: 1.5, gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, mb: 2.5 }}>
            {props.kpis.map((k, i) => (
              <Kpi key={k.rotulo} {...k} destaque={i === 0} />
            ))}
          </Box>

          <Paper variant="outlined" sx={{ mb: 2.5 }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2, pt: 1.5 }}>
              <Tabs value={aba} onChange={(_, v) => setAba(v)} variant="scrollable" allowScrollButtonsMobile>
                <Tab label={`Aprovações (${props.aprovacoes.length})`} sx={{ textTransform: "none", fontWeight: 700 }} />
                <Tab label="Pousadas" sx={{ textTransform: "none", fontWeight: 700 }} />
                <Tab label="Instagram" sx={{ textTransform: "none", fontWeight: 700 }} />
                <Tab label="Agentes" sx={{ textTransform: "none", fontWeight: 700 }} />
              </Tabs>
              <Typography sx={{ color: "text.secondary", fontSize: 11.5, display: { xs: "none", sm: "block" } }}>
                gerado {gerado}
              </Typography>
            </Stack>
            <Divider />

            {aba === 0 ? (
              <Box>
                {props.aprovacoes.map((a) => (
                  <Stack
                    key={a.titulo}
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1.5}
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    sx={{ px: 2, py: 1.6, borderBottom: "1px solid", borderColor: "divider", "&:last-of-type": { borderBottom: 0 } }}
                  >
                    <Chip size="small" label={a.tipo} color={CORES[a.tipo] || "default"} sx={{ minWidth: 86 }} />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{a.titulo}</Typography>
                      <Typography sx={{ color: "text.secondary", fontSize: 12.5, lineHeight: 1.5 }}>{a.detalhe}</Typography>
                    </Box>
                    <Button
                      size="small"
                      variant="outlined"
                      endIcon={<ArrowForwardIcon fontSize="small" />}
                      href={a.href}
                      target={a.href.startsWith("http") ? "_blank" : undefined}
                      rel={a.href.startsWith("http") ? "noopener" : undefined}
                    >
                      {a.acao}
                    </Button>
                  </Stack>
                ))}
              </Box>
            ) : null}

            {aba === 1 ? (
              <Box sx={{ p: 2.5, display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", md: "1.1fr 1fr" } }}>
                <Stack spacing={1.4}>
                  <Barra rotulo="Responderam (não automático)" valor={props.pousadas.responderam} total={props.pousadas.threads} cor="success.main" />
                  <Barra rotulo="Só automação" valor={props.pousadas.soAutomacao} total={props.pousadas.threads} cor="warning.main" />
                  <Barra rotulo="Sem resposta" valor={props.pousadas.semResposta} total={props.pousadas.threads} cor="error.main" />
                </Stack>
                <Box>
                  <Typography sx={{ fontSize: 13, color: "text.secondary", mb: 0.5 }}>
                    {props.pousadas.threads} conversas na janela · {props.pousadas.paradas48h} paradas há mais de 48h
                  </Typography>
                  <Typography sx={{ fontSize: 13, lineHeight: 1.6 }}>{props.pousadas.nota}</Typography>
                </Box>
              </Box>
            ) : null}

            {aba === 2 ? (
              <Box sx={{ p: 2.5 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
                  <InstagramIcon fontSize="small" sx={{ color: "text.secondary" }} />
                  <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{props.instagram.perfil}</Typography>
                </Stack>
                <Box sx={{ display: "grid", gap: 1.5, gridTemplateColumns: { xs: "1fr 1fr 1fr" }, maxWidth: 520 }}>
                  <Kpi rotulo="Seguidores" valor={String(props.instagram.seguidores)} detalhe="no perfil" />
                  <Kpi rotulo="Posts" valor={String(props.instagram.posts)} detalhe="publicados" />
                  <Kpi rotulo="Views no reel" valor={props.instagram.viewsReel.toLocaleString("pt-BR")} detalhe="contagem pública" />
                </Box>
                <Stack direction="row" spacing={1} alignItems="flex-start" sx={{ mt: 2 }}>
                  <WarningIcon fontSize="small" sx={{ color: "warning.main", mt: 0.2 }} />
                  <Typography sx={{ fontSize: 13, color: "text.secondary", lineHeight: 1.6 }}>
                    {props.instagram.nota} Contatos com origem Instagram: {props.instagram.origemCrm}.
                  </Typography>
                </Stack>
              </Box>
            ) : null}

            {aba === 3 ? (
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Agente</TableCell>
                      <TableCell>Área</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>O que faz hoje</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {props.agentes.map((a) => (
                      <TableRow key={a.nome} hover>
                        <TableCell sx={{ fontWeight: 700 }}>{a.nome}</TableCell>
                        <TableCell>{a.area}</TableCell>
                        <TableCell>
                          <Chip size="small" label={a.status} color={statusColor(a.status)} variant={a.status === "Atenção" ? "filled" : "outlined"} />
                        </TableCell>
                        <TableCell sx={{ color: "text.secondary", fontSize: 12.5 }}>{a.detalhe}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : null}
          </Paper>

          <Paper variant="outlined" sx={{ p: 2 }}>
            <Stack direction="row" spacing={1} alignItems="flex-start">
              <CopyIcon fontSize="small" sx={{ color: "text.secondary", mt: 0.2 }} />
              <Box>
                <Typography sx={{ fontWeight: 700, fontSize: 13.5 }}>Este painel é um retrato, não uma integração</Typography>
                <Typography sx={{ color: "text.secondary", fontSize: 12.5, lineHeight: 1.6 }}>
                  Os números vêm de <code>src/data/painel-bside.json</code>, atualizado por script e commitado junto com o site.
                  Não há chamada ao CRM em tempo real: o painel não cai se a VPS cair e não expõe o Postgres ao Vercel.
                  Para atualizar, rode o gerador de snapshot e publique; a data de geração aparece no topo.
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Container>
      </Box>
    </>
  );
}

export async function getStaticProps() {
  return { props: snapshot as PainelProps, revalidate: 60 };
}
