// src/pages/api/admin/financeiro.ts — proxy de /bridge/financeiro (uso: /admin/vendas)
import type { NextApiRequest, NextApiResponse } from "next";
import { proxyBridge } from "@/lib/bridgeAdmin";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  return proxyBridge(req, res, "financeiro");
}
