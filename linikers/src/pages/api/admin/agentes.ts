// src/pages/api/admin/agentes.ts
/**
 * Proxy do admin para a ponte da VPS.
 *
 * A página /admin/agentes roda na Vercel e não enxerga a VPS. Esta rota exige sessão
 * de admin e repassa para `GET {ADMIN_BRIDGE_URL}/agentes` com o token de serviço
 * (header x-bridge-token). O token vive só no servidor — nunca vai para o browser.
 */
import type { NextApiRequest, NextApiResponse } from "next";
import { exigirAdmin } from "@/lib/adminAuth";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido" });
  }

  const sessao = await exigirAdmin(req, res);
  if (!sessao) return;

  const base = (process.env.ADMIN_BRIDGE_URL || "").replace(/\/+$/, "");
  const token = process.env.ADMIN_BRIDGE_TOKEN || "";
  if (!base || !token) {
    return res.status(503).json({
      error: "Ponte não configurada (ADMIN_BRIDGE_URL / ADMIN_BRIDGE_TOKEN ausentes).",
    });
  }

  try {
    const r = await fetch(`${base}/agentes`, {
      headers: { "x-bridge-token": token },
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    const corpo = await r.json().catch(() => ({}));
    if (!r.ok) {
      return res.status(502).json({
        error: corpo?.error || `Ponte respondeu HTTP ${r.status}`,
      });
    }
    return res.status(200).json(corpo);
  } catch (erro) {
    console.error("api/admin/agentes", erro instanceof Error ? erro.message : erro);
    return res.status(502).json({ error: "Ponte indisponível" });
  }
}
