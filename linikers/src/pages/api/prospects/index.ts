// /api/prospects - CRUD de leads de prospeccao
// Persistencia: memoria (intra-instancia) + /tmp (Vercel writable)
import type { NextApiRequest, NextApiResponse } from "next";
import fs from "fs";
import { exigirAdmin } from "@/lib/adminAuth";

const TMP_PATH = "/tmp/prospects.json";

export interface Prospect {
  id: string;
  name: string;
  address?: string;
  phone?: string;
  website?: string;
  category?: string;
  source: string;
  notes: string;
  status: "new" | "contacted" | "interested" | "converted" | "lost";
  createdAt: string;
  updatedAt: string;
  contactedAt?: string;
}

// Cache em memoria (sobrevive enquanto a instancia Vercel estiver "quente")
let memCache: Prospect[] | null = null;

function readProspects(): Prospect[] {
  if (memCache) return memCache;
  try {
    if (fs.existsSync(TMP_PATH)) {
      memCache = JSON.parse(fs.readFileSync(TMP_PATH, "utf-8"));
      return memCache!;
    }
  } catch {}
  return [];
}

function writeProspects(data: Prospect[]) {
  memCache = data;
  try { fs.writeFileSync(TMP_PATH, JSON.stringify(data, null, 2)); } catch {}
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // CRM de prospecção: só admin logado. Antes era pública para leitura e escrita
  // (gravava em /tmp) — qualquer um lia a carteira e inseria lead falso.
  const sessao = await exigirAdmin(req, res);
  if (!sessao) return;

  const { method } = req;

  switch (method) {
    case "GET": {
      const { status } = req.query;
      let prospects = readProspects();
      const total = prospects.length;
      if (status && status !== "all") {
        prospects = prospects.filter((p) => p.status === status);
      }

      // Metricas do funil
      const newCount = prospects.filter((p) => p.status === "new").length;
      const contactedCount = prospects.filter((p) => p.status === "contacted").length;
      const interestedCount = prospects.filter((p) => p.status === "interested").length;
      const convertedCount = prospects.filter((p) => p.status === "converted").length;
      const lostCount = prospects.filter((p) => p.status === "lost").length;

      // Taxa de conversao (convertidos / total que saiu do funil)
      const closed = convertedCount + lostCount;
      const conversionRate = closed > 0 ? (convertedCount / closed) * 100 : 0;

      // Tempo medio ate converter (dias)
      const converted = prospects.filter((p) => p.status === "converted" && p.createdAt && p.updatedAt);
      let avgDaysToConvert = 0;
      if (converted.length > 0) {
        const totalDays = converted.reduce((sum, p) => {
          const start = new Date(p.createdAt).getTime();
          const end = new Date(p.contactedAt || p.updatedAt).getTime();
          return sum + Math.max(0, (end - start) / 86400000);
        }, 0);
        avgDaysToConvert = Math.round((totalDays / converted.length) * 10) / 10;
      }

      const stats = { total, new: newCount, contacted: contactedCount, interested: interestedCount, converted: convertedCount, lost: lostCount };
      const metrics = { conversionRate: Math.round(conversionRate * 10) / 10, avgDaysToConvert };
      return res.status(200).json({ prospects, stats, metrics });
    }

    case "POST": {
      const { name, address, phone, website, category, notes, source } = req.body;
      if (!name) return res.status(400).json({ error: "name é obrigatório" });

      const prospects = readProspects();
      const now = new Date().toISOString();
      const newProspect: Prospect = {
        id: `prosp_${Date.now()}`,
        name,
        address: address || "",
        phone: phone || "",
        website: website || "",
        category: category || "",
        source: source || "manual",
        notes: notes || "",
        status: "new",
        createdAt: now,
        updatedAt: now,
      };
      prospects.push(newProspect);
      writeProspects(prospects);
      return res.status(201).json(newProspect);
    }

    case "PATCH": {
      const { id, ...updates } = req.body;
      if (!id) return res.status(400).json({ error: "id é obrigatório" });

      const prospects = readProspects();
      const idx = prospects.findIndex((p) => p.id === id);
      if (idx === -1) return res.status(404).json({ error: "Prospect não encontrado" });

      if (updates.status === "contacted" && !prospects[idx].contactedAt) {
        updates.contactedAt = new Date().toISOString();
      }
      updates.updatedAt = new Date().toISOString();
      prospects[idx] = { ...prospects[idx], ...updates };
      writeProspects(prospects);
      return res.status(200).json(prospects[idx]);
    }

    case "DELETE": {
      const { id } = req.query;
      if (!id) return res.status(400).json({ error: "id é obrigatório" });

      const prospects = readProspects();
      const idx = prospects.findIndex((p) => p.id === id);
      if (idx === -1) return res.status(404).json({ error: "Prospect não encontrado" });

      prospects.splice(idx, 1);
      writeProspects(prospects);
      return res.status(200).json({ success: true });
    }

    default:
      res.setHeader("Allow", ["GET", "POST", "PATCH", "DELETE"]);
      return res.status(405).end(`Method ${method} Not Allowed`);
  }
}
