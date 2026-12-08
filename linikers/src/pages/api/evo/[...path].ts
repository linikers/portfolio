// src/pages/api/evo/[...path].ts
//
// Ponte para a Evolution API (WhatsApp) que roda na VPS.
//
// SEGURANÇA (08/12/2026): esta rota era um proxy ABERTO — sem auth, com
// `Access-Control-Allow-Origin: *` e com a URL e a apikey da Evolution
// HARDCODED no arquivo, num repositório PÚBLICO. Na prática, qualquer pessoa na
// internet chamava `linikers.cloud/api/evo/<qualquer-coisa>` e o proxy injetava
// a chave sozinho: ler conversas, enviar mensagem, mexer em instância.
//
// Agora:
//   - exige sessão de admin (cookie HttpOnly do /admin) — mesma auth do painel;
//   - URL e apikey vêm do ambiente (EVO_URL, EVO_KEY);
//   - sem EVO_URL/EVO_KEY a rota responde 404 (desligada por padrão);
//   - sem CORS: só a própria origem usa.

import type { NextApiRequest, NextApiResponse } from "next";
import { exigirAdmin } from "@/lib/adminAuth";

const EVO_URL = (process.env.EVO_URL || "").replace(/\/+$/, "");
const EVO_KEY = process.env.EVO_KEY || "";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Desligada por padrão: só liga quando o ambiente tem a config.
  if (!EVO_URL || !EVO_KEY) {
    return res.status(404).json({ error: "Not found" });
  }

  const sessao = await exigirAdmin(req, res);
  if (!sessao) return;

  const { path } = req.query;
  if (!path || !Array.isArray(path)) {
    return res.status(400).json({ error: "Missing path" });
  }

  const evoPath = `/${path.join("/")}`;
  const url = `${EVO_URL}${evoPath}`;

  try {
    const apiResp = await fetch(url, {
      method: req.method,
      headers: {
        apikey: EVO_KEY,
        "Content-Type": "application/json",
      },
    });

    const contentType = apiResp.headers.get("content-type") || "application/json";
    res.setHeader("Content-Type", contentType);

    const body = await apiResp.text();
    return res.status(apiResp.status).send(body);
  } catch (err: unknown) {
    // Não devolve a mensagem crua do upstream (vaza host/porta interna).
    console.error("[evo-proxy]", err);
    return res.status(502).json({ error: "Evolution API unreachable" });
  }
}
