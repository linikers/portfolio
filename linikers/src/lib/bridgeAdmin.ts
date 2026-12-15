import type { NextApiRequest, NextApiResponse } from "next";
import { exigirAdmin } from "@/lib/adminAuth";

/**
 * Proxy server-side para a ponte read-only do marketing-os (/api/bridge/*).
 * O token (ADMIN_BRIDGE_TOKEN) nunca sai do servidor; o browser só fala com
 * /api/admin/* depois de ter sessão de admin.
 */
export async function proxyBridge(req: NextApiRequest, res: NextApiResponse, rota: "vendas" | "financeiro") {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido" });
  }
  const sessao = await exigirAdmin(req, res);
  if (!sessao) return;

  const base = (process.env.ADMIN_BRIDGE_URL || "").replace(/\/$/, "");
  const token = process.env.ADMIN_BRIDGE_TOKEN || "";
  if (!base || !token) {
    return res.status(503).json({
      error: "Ponte não configurada: defina ADMIN_BRIDGE_URL e ADMIN_BRIDGE_TOKEN na Vercel.",
    });
  }
  try {
    const r = await fetch(`${base}/bridge/${rota}`, {
      headers: { "x-bridge-token": token },
      signal: AbortSignal.timeout(15000),
    });
    if (!r.ok) {
      console.error(`api/admin/${rota}: ponte respondeu ${r.status}`);
      return res.status(502).json({ error: `Ponte respondeu ${r.status}` });
    }
    const dados = await r.json();
    return res.status(200).json(dados);
  } catch (erro) {
    console.error(`api/admin/${rota}`, erro instanceof Error ? erro.message : erro);
    return res.status(502).json({ error: "Ponte indisponível" });
  }
}
