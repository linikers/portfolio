import type { NextApiRequest, NextApiResponse } from "next";
import { exigirAdmin } from "@/lib/adminAuth";

type RespostaBridge = { ok: boolean; status: number; dados: any };

/**
 * Chama a ponte do marketing-os (/api/bridge/<rota>) com o token de serviço.
 * O token (ADMIN_BRIDGE_TOKEN) nunca sai do servidor.
 */
export async function chamarBridge(
  rota: string,
  opts: { method?: string; body?: unknown } = {},
): Promise<RespostaBridge> {
  const base = (process.env.ADMIN_BRIDGE_URL || "").replace(/\/$/, "");
  const token = process.env.ADMIN_BRIDGE_TOKEN || "";
  if (!base || !token) {
    return {
      ok: false,
      status: 503,
      dados: { error: "Ponte não configurada: defina ADMIN_BRIDGE_URL e ADMIN_BRIDGE_TOKEN na Vercel." },
    };
  }
  try {
    const r = await fetch(`${base}/bridge/${rota}`, {
      method: opts.method || "GET",
      headers: {
        "x-bridge-token": token,
        ...(opts.body ? { "Content-Type": "application/json" } : {}),
      },
      body: opts.body ? JSON.stringify(opts.body) : undefined,
      signal: AbortSignal.timeout(15000),
    });
    const dados = await r.json().catch(() => ({ error: `Ponte respondeu ${r.status}` }));
    if (!r.ok) console.error(`api/admin ponte ${rota}: status ${r.status}`);
    return { ok: r.ok, status: r.status, dados };
  } catch (erro) {
    console.error(`api/admin ponte ${rota}:`, erro instanceof Error ? erro.message : erro);
    return { ok: false, status: 502, dados: { error: "Ponte indisponível" } };
  }
}

/** Proxy GET autenticado (exigirAdmin) para uma rota read-only da ponte. */
export async function proxyBridge(req: NextApiRequest, res: NextApiResponse, rota: "vendas" | "financeiro") {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido" });
  }
  const sessao = await exigirAdmin(req, res);
  if (!sessao) return;
  const r = await chamarBridge(rota);
  return res.status(r.ok ? 200 : r.status).json(r.dados);
}
