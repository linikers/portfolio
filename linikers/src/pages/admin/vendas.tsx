"use client";

// src/pages/admin/vendas.tsx
// Vendas e financeiro: funil real do CRM (marketing_os via ponte) + lançamentos
// manuais do financeiro.json. Sem dado = diz que não tem dado (nunca zero fingido).
import { useCallback, useEffect, useState } from "react";
import Head from "next/head";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  CircularProgress,
  Container,
  Divider,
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

type Vendas = {
  geradoEm: string;
  total: number;
  funil: Record<string, number>;
  interacoes: { h24: { total: number; contatos: number }; d7: { total: number; contatos: number } };
  propostas: { nome: string; telefone: string | null; estagio: string; ultimaInteracao: string | null; horasParado: number | null }[];
  vazias: boolean;
};

type Financeiro = {
  geradoEm: string;
  configurado: boolean;
  moeda: string;
  mes: string;
  mrr: number;
  receitasMes: number;
  despesasMes: number;
  resultado: number;
  pendentes: { receber: number; pagar: number };
  lancamentos: {
    id: string;
    data: string;
    tipo: string;
    descricao: string;
    valor: number;
    cliente?: string;
    recorrente?: boolean;
    status: "pendente" | "confirmado";
    confirmadoEm: string | null;
  }[];
  aviso: string | null;
};

const NUM = new Intl.NumberFormat("pt-BR");
const MOEDA = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

const ROTULO_ESTAGIO: Record<string, string> = {
  NOVO: "Novo (nunca respondeu)",
  CONTATO_REALIZADO: "Falou com a gente",
  ORCAMENTO_ENVIADO: "Proposta enviada",
  NEGOCIACAO: "Negociação",
  CONVERTIDO: "Fechado",
  PERDIDO: "Perdido",
  INATIVO: "Inativo",
};

function horas(v: number | null) {
  if (v === null || v === undefined) return "—";
  if (v < 24) return `${Math.round(v)}h`;
  return `${(v / 24).toFixed(1).replace(".", ",")} dias`;
}

function dataHora(iso: string | null) {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isFinite(d.getTime()) ? d.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "—";
}

export default function VendasPage() {
  const [vendas, setVendas] = useState<Vendas | null>(null);
  const [fin, setFin] = useState<Financeiro | null>(null);
  const [erroVendas, setErroVendas] = useState<string | null>(null);
  const [erroFin, setErroFin] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [salvandoId, setSalvandoId] = useState<string | null>(null);

  const confirmar = useCallback(async (id: string) => {
    setSalvandoId(id);
    try {
      const r = await fetch("/api/admin/financeiro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || `HTTP ${r.status}`);
      setFin(j as Financeiro);
      setErroFin(null);
    } catch (e) {
      setErroFin(e instanceof Error ? e.message : "Falha ao confirmar lançamento");
    } finally {
      setSalvandoId(null);
    }
  }, []);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErroVendas(null);
    setErroFin(null);
    const [rv, rf] = await Promise.allSettled([
      fetch("/api/admin/vendas").then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(j.error || `HTTP ${r.status}`);
        return j as Vendas;
      }),
      fetch("/api/admin/financeiro").then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(j.error || `HTTP ${r.status}`);
        return j as Financeiro;
      }),
    ]);
    if (rv.status === "fulfilled") setVendas(rv.value);
    else setErroVendas(rv.reason instanceof Error ? rv.reason.message : "Falha ao ler vendas");
    if (rf.status === "fulfilled") setFin(rf.value);
    else setErroFin(rf.reason instanceof Error ? rf.reason.message : "Falha ao ler financeiro");
    setCarregando(false);
  }, []);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  const funil = vendas ? Object.entries(vendas.funil).sort((a, b) => b[1] - a[1]) : [];
  const maior = funil.length ? funil[0][1] : 0;

  return (
    <>
      <Head>
        <title>Vendas e financeiro · Centro de controle</title>
      </Head>
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Vendas e financeiro
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Funil real do CRM marketing_os (ponte read-only){vendas ? ` · atualizado ${dataHora(vendas.geradoEm)}` : ""}
            </Typography>
          </Box>
          <Button size="small" variant="outlined" onClick={() => void carregar()} disabled={carregando} startIcon={<RefreshIcon />}>
            Atualizar
          </Button>
        </Stack>

        {carregando && !vendas && !erroVendas ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
            <CircularProgress size={26} />
          </Box>
        ) : null}

        {erroVendas ? (
          <Alert severity="warning" sx={{ mb: 2 }}>
            Vendas: {erroVendas}
          </Alert>
        ) : null}

        {vendas ? (
          <>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mb: 3 }} useFlexGap flexWrap="wrap">
              <Card variant="outlined" sx={{ flex: "1 1 150px" }}>
                <CardContent>
                  <Typography variant="caption" color="text.secondary">Contatos ativos</Typography>
                  <Typography variant="h6">{NUM.format(vendas.total)}</Typography>
                </CardContent>
              </Card>
              <Card variant="outlined" sx={{ flex: "1 1 150px" }}>
                <CardContent>
                  <Typography variant="caption" color="text.secondary">Falaram com a gente</Typography>
                  <Typography variant="h6">{NUM.format((vendas.funil.CONTATO_REALIZADO || 0) + (vendas.funil.ORCAMENTO_ENVIADO || 0) + (vendas.funil.NEGOCIACAO || 0) + (vendas.funil.CONVERTIDO || 0))}</Typography>
                </CardContent>
              </Card>
              <Card variant="outlined" sx={{ flex: "1 1 150px" }}>
                <CardContent>
                  <Typography variant="caption" color="text.secondary">Propostas em aberto</Typography>
                  <Typography variant="h6">{NUM.format((vendas.funil.ORCAMENTO_ENVIADO || 0) + (vendas.funil.NEGOCIACAO || 0))}</Typography>
                </CardContent>
              </Card>
              <Card variant="outlined" sx={{ flex: "1 1 150px" }}>
                <CardContent>
                  <Typography variant="caption" color="text.secondary">Fechados</Typography>
                  <Typography variant="h6">{NUM.format(vendas.funil.CONVERTIDO || 0)}</Typography>
                </CardContent>
              </Card>
              <Card variant="outlined" sx={{ flex: "1 1 170px" }}>
                <CardContent>
                  <Typography variant="caption" color="text.secondary">Interações (24h · 7d)</Typography>
                  <Typography variant="h6">{NUM.format(vendas.interacoes.h24.total)} · {NUM.format(vendas.interacoes.d7.total)}</Typography>
                  <Typography variant="caption" color="text.secondary">{vendas.interacoes.h24.contatos} contatos · {vendas.interacoes.d7.contatos} contatos</Typography>
                </CardContent>
              </Card>
            </Stack>

            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Funil por estágio</Typography>
            <Card variant="outlined" sx={{ mb: 3 }}>
              <CardContent>
                {funil.length === 0 ? (
                  <Typography variant="body2" color="text.secondary">Nenhum contato no CRM.</Typography>
                ) : (
                  <Stack spacing={1.2}>
                    {funil.map(([estagio, n]) => (
                      <Box key={estagio}>
                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2">{ROTULO_ESTAGIO[estagio] || estagio}</Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>{NUM.format(n)}</Typography>
                        </Stack>
                        <Box sx={{ height: 8, bgcolor: "action.hover", borderRadius: 1, overflow: "hidden", mt: 0.4 }}>
                          <Box sx={{ height: "100%", width: `${maior ? Math.max(2, (n / maior) * 100) : 0}%`, bgcolor: "primary.main", borderRadius: 1 }} />
                        </Box>
                      </Box>
                    ))}
                  </Stack>
                )}
              </CardContent>
            </Card>

            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Propostas em aberto</Typography>
            {vendas.propostas.length === 0 ? (
              <Alert severity="info" sx={{ mb: 3 }}>Nenhuma proposta em aberto no CRM.</Alert>
            ) : (
              <TableContainer component={Card} variant="outlined" sx={{ mb: 3 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Contato</TableCell>
                      <TableCell>Telefone</TableCell>
                      <TableCell>Estágio</TableCell>
                      <TableCell>Última interação</TableCell>
                      <TableCell align="right">Parado há</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {vendas.propostas.map((p, i) => (
                      <TableRow key={i}>
                        <TableCell>{p.nome}</TableCell>
                        <TableCell>{p.telefone || "—"}</TableCell>
                        <TableCell>{ROTULO_ESTAGIO[p.estagio] || p.estagio}</TableCell>
                        <TableCell>{dataHora(p.ultimaInteracao)}</TableCell>
                        <TableCell align="right">{horas(p.horasParado)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </>
        ) : null}

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Financeiro</Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1.5 }}>
          Ordem de pagamento/recebimento: o Marcelo lança como pendente; você ticka aqui quando confirmar o pagamento. Os totais contam só o que está confirmado.
        </Typography>
        {erroFin ? <Alert severity="warning" sx={{ mb: 2 }}>Financeiro: {erroFin}</Alert> : null}
        {fin ? (
          fin.lancamentos.length === 0 ? (
            <Alert severity="info">
              Sem lançamento registrado ainda. Finanças zeradas de propósito — lance em{" "}
              <code>/root/bside-digital/financeiro.json</code> e o painel calcula MRR, receitas/despesas do mês e resultado.
              Exemplo: <code>{'{"lancamentos":[{"id":"2026-12-15-01","data":"2026-12-15","tipo":"receita","descricao":"Página profissional","valor":397,"cliente":"Nome","recorrente":false,"status":"pendente"}]}'}</code>
            </Alert>
          ) : (
            <>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} useFlexGap flexWrap="wrap" sx={{ mb: 2 }}>
                <Card variant="outlined" sx={{ flex: "1 1 160px" }}>
                  <CardContent>
                    <Typography variant="caption" color="text.secondary">MRR (recorrentes confirmadas)</Typography>
                    <Typography variant="h6">{MOEDA.format(fin.mrr)}</Typography>
                  </CardContent>
                </Card>
                <Card variant="outlined" sx={{ flex: "1 1 160px" }}>
                  <CardContent>
                    <Typography variant="caption" color="text.secondary">Receitas do mês (confirmadas)</Typography>
                    <Typography variant="h6">{MOEDA.format(fin.receitasMes)}</Typography>
                  </CardContent>
                </Card>
                <Card variant="outlined" sx={{ flex: "1 1 160px" }}>
                  <CardContent>
                    <Typography variant="caption" color="text.secondary">Despesas do mês (confirmadas)</Typography>
                    <Typography variant="h6">{MOEDA.format(fin.despesasMes)}</Typography>
                  </CardContent>
                </Card>
                <Card variant="outlined" sx={{ flex: "1 1 160px" }}>
                  <CardContent>
                    <Typography variant="caption" color="text.secondary">Resultado do mês</Typography>
                    <Typography variant="h6">{MOEDA.format(fin.resultado)}</Typography>
                  </CardContent>
                </Card>
                <Card variant="outlined" sx={{ flex: "1 1 200px" }}>
                  <CardContent>
                    <Typography variant="caption" color="text.secondary">A confirmar</Typography>
                    <Typography variant="caption" color="text.secondary">
                      Receber {MOEDA.format(fin.pendentes?.receber || 0)} · Pagar {MOEDA.format(fin.pendentes?.pagar || 0)}
                    </Typography>
                  </CardContent>
                </Card>
              </Stack>

              <TableContainer component={Card} variant="outlined">
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell padding="checkbox">Pago?</TableCell>
                      <TableCell>Data</TableCell>
                      <TableCell>Tipo</TableCell>
                      <TableCell>Descrição</TableCell>
                      <TableCell align="right">Valor</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {fin.lancamentos.map((l) => {
                      const confirmado = l.status === "confirmado";
                      return (
                        <TableRow key={l.id} hover>
                          <TableCell padding="checkbox">
                            <Checkbox
                              checked={confirmado}
                              disabled={confirmado || salvandoId === l.id}
                              onChange={() => void confirmar(l.id)}
                              inputProps={{ "aria-label": `Confirmar pagamento: ${l.descricao}` }}
                            />
                          </TableCell>
                          <TableCell>{l.data}</TableCell>
                          <TableCell>{l.tipo === "receita" ? "Receita" : "Despesa"}</TableCell>
                          <TableCell>
                            {l.descricao}
                            {l.cliente ? ` · ${l.cliente}` : ""}
                            {l.recorrente ? " · recorrente" : ""}
                          </TableCell>
                          <TableCell align="right">{MOEDA.format(l.valor)}</TableCell>
                          <TableCell>
                            {confirmado
                              ? `Confirmado${l.confirmadoEm ? ` em ${dataHora(l.confirmadoEm)}` : ""}`
                              : "Pendente"}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </>
          )
        ) : null}
      </Container>
    </>
  );
}
