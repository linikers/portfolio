"use client";

// src/pages/admin/agentes.tsx
/**
 * Agentes e automação: o que o Hermes está rodando e o que está travado.
 *
 * Fonte: GET /api/admin/agentes → ponte VPS (cron, execuções, incidentes, kanban).
 * Nada aqui é digitado à mão: se a ponte cair, a tela diz que caiu em vez de
 * mostrar número velho como se fosse atual.
 */
import { useCallback, useEffect, useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import {
  Alert,
  Box,
  Button,
  Card,
  Chip,
  CircularProgress,
  Container,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { Refresh as RefreshIcon } from "@mui/icons-material";

type JobCron = {
  id: string;
  nome: string;
  enabled: boolean;
  ultimoStatus: string | null;
  falhasSeguidas: number;
  ultimaExecucao: string | null;
  erro: string | null;
  proximo: string | null;
};

type Bloqueado = {
  id: string;
  titulo: string;
  dono: string | null;
  motivo: string | null;
  diasParado: number | null;
  comentario: string | null;
};

type Dados = {
  geradoEm: string;
  cron: {
    total: number;
    ativos: number;
    pausados: number;
    porStatus: Record<string, number>;
    jobs: JobCron[];
    execucoes7d?: Record<string, number>;
    incidentesAbertos?: number;
    erro?: string;
  };
  kanban: Array<{ board: string; porStatus: Record<string, number>; bloqueados: Bloqueado[] }>;
};

function quando(iso: string | null | undefined) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
}

function Kpi({ rotulo, valor, sub }: { rotulo: string; valor: string; sub?: string }) {
  return (
    <Card variant="outlined" sx={{ p: 2, height: "100%" }}>
      <Typography sx={{ fontSize: 12, color: "text.secondary" }}>{rotulo}</Typography>
      <Typography sx={{ fontSize: 28, fontWeight: 800, lineHeight: 1.2 }}>{valor}</Typography>
      {sub && <Typography sx={{ fontSize: 12, color: "text.secondary" }}>{sub}</Typography>}
    </Card>
  );
}

export default function AdminAgentes() {
  const router = useRouter();
  const [dados, setDados] = useState<Dados | null>(null);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(true);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro("");
    try {
      const r = await fetch("/api/admin/agentes", { credentials: "same-origin", cache: "no-store" });
      if (r.status === 401) {
        router.replace("/admin/login?next=/admin/agentes");
        return;
      }
      const corpo = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(corpo?.error || "Falha ao consultar a ponte");
      setDados(corpo as Dados);
    } catch (e: unknown) {
      setErro(e instanceof Error ? e.message : "Falha ao consultar a ponte");
    } finally {
      setCarregando(false);
    }
  }, [router]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const exec = dados?.cron.execucoes7d || {};
  const ok = exec.completed || exec.ok || 0;
  const falhas = exec.failed || 0;
  const bloqueados = (dados?.kanban || []).flatMap((k) => k.bloqueados.map((b) => ({ ...b, board: k.board })));
  const jobsProblematicos = (dados?.cron.jobs || []).filter((j) => j.ultimoStatus === "error" || j.falhasSeguidas > 0);

  return (
    <>
      <Head>
        <title>Agentes | Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" gap={2} sx={{ mb: 3 }} flexWrap="wrap">
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              Agentes e automação
            </Typography>
            <Typography sx={{ color: "text.secondary", fontSize: 13 }}>
              Cron e kanban lidos da VPS ao vivo{dados?.geradoEm ? ` · gerado em ${quando(dados.geradoEm)}` : ""}
            </Typography>
          </Box>
          <Button onClick={carregar} startIcon={<RefreshIcon />} variant="outlined" disabled={carregando}>
            Atualizar
          </Button>
        </Stack>

        {erro && (
          <Alert severity="warning" sx={{ mb: 3 }}>
            {erro}
          </Alert>
        )}

        {carregando && !dados ? (
          <Box sx={{ display: "grid", placeItems: "center", py: 8 }}>
            <CircularProgress size={26} />
          </Box>
        ) : dados ? (
          <>
            <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, mb: 3 }}>
              <Kpi rotulo="Jobs" valor={`${dados.cron.ativos}/${dados.cron.total}`} sub={`${dados.cron.pausados} pausados`} />
              <Kpi rotulo="Execuções (7 dias)" valor={`${ok + falhas}`} sub={`${ok} ok · ${falhas} falhas`} />
              <Kpi rotulo="Incidentes abertos" valor={`${dados.cron.incidentesAbertos ?? 0}`} sub="cron_incidents sem fechar" />
              <Kpi rotulo="Cards bloqueados" valor={`${bloqueados.length}`} sub="kanban" />
            </Box>

            <Typography sx={{ fontWeight: 700, mb: 1, mt: 3 }}>Jobs com falha</Typography>
            {jobsProblematicos.length === 0 ? (
              <Alert severity="success" sx={{ mb: 3 }}>
                Nenhum job em erro agora.
              </Alert>
            ) : (
              <TableContainer component={Card} variant="outlined" sx={{ mb: 3 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Job</TableCell>
                      <TableCell align="right">Falhas seguidas</TableCell>
                      <TableCell>Último status</TableCell>
                      <TableCell>Última execução</TableCell>
                      <TableCell>Erro</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {jobsProblematicos.map((j) => (
                      <TableRow key={j.id}>
                        <TableCell sx={{ fontWeight: 600 }}>{j.nome}</TableCell>
                        <TableCell align="right">{j.falhasSeguidas}</TableCell>
                        <TableCell>
                          <Chip size="small" color={j.ultimoStatus === "error" ? "error" : "warning"} label={j.ultimoStatus || "—"} />
                        </TableCell>
                        <TableCell>{quando(j.ultimaExecucao)}</TableCell>
                        <TableCell sx={{ fontSize: 12, color: "text.secondary", maxWidth: 320 }}>
                          {(j.erro || "").split("\n")[0] || "—"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}

            <Typography sx={{ fontWeight: 700, mb: 1, mt: 3 }}>Cards bloqueados no kanban</Typography>
            {bloqueados.length === 0 ? (
              <Alert severity="success">Nenhum card bloqueado.</Alert>
            ) : (
              <TableContainer component={Card} variant="outlined">
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Quadro</TableCell>
                      <TableCell>Card</TableCell>
                      <TableCell>Dono</TableCell>
                      <TableCell align="right">Parado há</TableCell>
                      <TableCell>Motivo</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {bloqueados.map((b) => (
                      <TableRow key={`${b.board}-${b.id}`}>
                        <TableCell sx={{ fontSize: 12 }}>{b.board}</TableCell>
                        <TableCell sx={{ fontWeight: 600, maxWidth: 300 }}>{b.titulo}</TableCell>
                        <TableCell>{b.dono || "—"}</TableCell>
                        <TableCell align="right">
                          {b.diasParado === null ? "—" : `${b.diasParado} d`}
                        </TableCell>
                        <TableCell sx={{ fontSize: 12, color: "text.secondary", maxWidth: 260 }}>
                          {b.motivo || (b.comentario || "").split("\n")[0] || "—"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </>
        ) : null}
      </Container>
    </>
  );
}
