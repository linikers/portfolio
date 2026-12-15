// src/pages/api/admin/vendas.ts — proxy de /bridge/vendas (uso: /admin/vendas)
import type { NextApiRequest, NextApiResponse } from "next";
import { proxyBridge } from "@/lib/bridgeAdmin";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  return proxyBridge(req, res, "vendas");
}
