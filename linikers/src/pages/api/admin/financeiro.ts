// src/pages/api/admin/financeiro.ts — GET = ponte /bridge/financeiro; POST = tick de confirmação
import type { NextApiRequest, NextApiResponse } from "next";
import { exigirAdmin } from "@/lib/adminAuth";
import { chamarBridge, proxyBridge } from "@/lib/bridgeAdmin";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") return proxyBridge(req, res, "financeiro");
  if (req.method === "POST") {
    res.setHeader("Cache-Control", "no-store");
    const sessao = await exigirAdmin(req, res);
    if (!sessao) return;
    const id = typeof req.body?.id === "string" ? req.body.id : "";
    if (!id) return res.status(400).json({ error: "id obrigatório" });
    const r = await chamarBridge("financeiro/confirmar", { method: "POST", body: { id } });
    return res.status(r.ok ? 200 : r.status).json(r.dados);
  }
  res.setHeader("Allow", "GET, POST");
  return res.status(405).json({ error: "Método não permitido" });
}
