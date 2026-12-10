#!/usr/bin/env python3
"""Atualiza src/data/painel-bside.json com o retrato atual do CRM.

Uso: DATABASE_URL=postgres://... python3 scripts/painel-snapshot.py
Sem integração em runtime: o painel lê o JSON commitado; este script só
refresca os números antes de um commit.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
ALVO = RAIZ / 'src' / 'data' / 'painel-bside.json'

SQL = """
with base as (
  select id, estagio::text estagio from contatos where deleted_at is null
),
touched as (
  select c.id,
    max(h.timestamp) filter (where h.tipo='msg.enviada') ue,
    max(h.timestamp) filter (where h.tipo='msg.recebida') ur
  from contatos c join historico_interacoes h on h.contato_id=c.id
  where c.deleted_at is null and c.origem='pousadas' and h.timestamp>=now()-interval '21 days'
  group by c.id
),
rep as (
  select t.id,
    bool_or(lower(coalesce(h.payload->>'texto','')) ~ '(agradece|bem.?vind|seja bem|aguarde|clique no link|faça seu agendamento|reservar o seu horário|não estamos disponíveis|responderemos|enviar a data|consulte valores|para consultar)') auto,
    bool_or(not (lower(coalesce(h.payload->>'texto','')) ~ '(agradece|bem.?vind|seja bem|aguarde|clique no link|faça seu agendamento|reservar o seu horário|não estamos disponíveis|responderemos|enviar a data|consulte valores|para consultar)')) humano
  from touched t join historico_interacoes h on h.contato_id=t.id and h.tipo='msg.recebida' and h.timestamp>=now()-interval '21 days'
  group by t.id
)
select
  (select count(*) from base) ativos,
  (select count(*) from base where estagio='CONVERTIDO') vendas,
  (select count(*) from contatos where deleted_at is null and lower(coalesce(origem,'')) like '%instagram%') origem_instagram,
  (select count(*) from touched) threads,
  (select count(*) from touched t left join rep r on r.id=t.id where r.humano) responderam,
  (select count(*) from touched t left join rep r on r.id=t.id where r.auto and not r.humano) so_automacao,
  (select count(*) from touched where ur is null) sem_resposta,
  (select count(*) from touched where ue is not null and ue < now()-interval '48 hours') paradas_48h;
"""


def main() -> int:
    url = os.environ.get('DATABASE_URL')
    if not url:
        return sys.exit('defina DATABASE_URL')
    saida = subprocess.run(['psql', url, '-At', '-F', '|', '-c', SQL], capture_output=True, text=True)
    if saida.returncode != 0:
        return sys.exit('psql falhou: ' + saida.stderr[:300])
    ativos, vendas, insta, threads, responderam, so_auto, sem_resp, paradas = saida.stdout.strip().split('|')
    n = lambda v: int(v)

    dados = json.loads(ALVO.read_text(encoding='utf-8'))
    agora = datetime.now(timezone.utc)
    dados['geradoEm'] = agora.strftime('%Y-%m-%dT%H:%M:%SZ')
    dados['janela'] = f"snapshot {agora.strftime('%d/%m/%Y %H:%M UTC')} · sem integração em tempo real"

    dados['kpis'][1] = {'rotulo': 'Leads parados +48h', 'valor': str(n(paradas)), 'detalhe': 'pousadas com a bola nossa'}
    dados['kpis'][3] = {'rotulo': 'Vendas', 'valor': str(n(vendas)), 'detalhe': f'{n(ativos):,} contatos ativos'.replace(',', '.')}

    dados['pousadas'] = {
        'threads': n(threads),
        'responderam': n(responderam),
        'soAutomacao': n(so_auto),
        'semResposta': n(sem_resp),
        'paradas48h': n(paradas),
        'nota': dados['pousadas'].get('nota', ''),
    }
    dados['instagram']['origemCrm'] = n(insta)

    ALVO.write_text(json.dumps(dados, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    print(f"painel atualizado · {ativos} contatos · {vendas} vendas · pousadas {responderam}/{threads} humanas "
          f"· {so_auto} só automação · {sem_resp} sem resposta · {paradas} paradas +48h")
    return 0


if __name__ == '__main__':
    sys.exit(main())
