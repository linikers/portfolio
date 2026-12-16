import Link from "next/link";
import c from "./ConsultoriaIA.module.css";
import { wa } from "@/lib/bside";

/**
 * LP /bside/consultoria-ia — Consultoria de Precificação com IA (R$ 97).
 * Estetica escura com acento vermelho unico, terminal e faixa de fatos
 * (referencia visual: refuseless.com). Todo numero vem do servico no catalogo
 * do site (servicos.ts); texto em linguagem simples, sem jargao.
 */
const MSG = "Oi, Márcia! Quero a Consultoria de Precificação com IA para o meu negócio. Meu segmento é: ";
const WPP = wa(MSG);
const WPP_PRECO = wa("Oi, Márcia! Quero a Consultoria de Precificação com IA (R$ 97). Meu negócio é: ");

export default function ConsultoriaIA() {
  return (
    <div className={c.root}>
      <div className={c.topbar}>
        <span className={c.tag}>NOVO</span>
        <span>Consulta de preço com IA: resposta em até 72 horas e prévia antes de pagar</span>
        <span className={c.chev}>→</span>
      </div>

      <header className={c.header}>
        <div className={`${c.wrap} ${c.nav}`}>
          <Link href="/bside" className={c.logo} aria-label="Bside Digital Studio — página inicial">
            <span className={c.mark} />
            bside digital studio
          </Link>
          <nav className={c.menu} aria-label="Nesta página">
            <a href="#recebe">Consultoria</a>
            <a href="#como">Como funciona</a>
            <a href="#preco">Preço</a>
            <Link href="/bside">Outros serviços</Link>
          </nav>
          <div className={c.acoes}>
            <a className={`${c.btn} ${c.btnGhost}`} href={WPP} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a className={`${c.btn} ${c.btnRed}`} href={WPP} target="_blank" rel="noopener noreferrer">
              Pedir orçamento
            </a>
          </div>
        </div>
      </header>

      <section className={c.hero}>
        <div className={`${c.wrap} ${c.heroGrid}`}>
          <div>
            <div className={c.olho}>Consultoria de precificação com IA · Maringá e todo o Brasil</div>
            <h1>
              Pare de chutar o preço.
              <br />
              Use <span className={c.hl}>IA</span> para precificar.
            </h1>
            <p className={c.sub}>
              Mercado, concorrência e custos analisados para você saber quanto cobrar — com faixa recomendada e
              margem, em até 72 horas.
            </p>
            <div className={c.ctas}>
              <a className={`${c.btn} ${c.btnRed} ${c.lg}`} href={WPP} target="_blank" rel="noopener noreferrer">
                Falar no WhatsApp <span className={c.ar}>→</span>
              </a>
              <a className={`${c.btn} ${c.btnGhost} ${c.lg}`} href="#recebe">
                Ver o que você recebe
              </a>
            </div>
          </div>

          <div className={c.term} aria-hidden="true">
            <div className={c.termTop}>
              <span>CONSULTORIA</span>
              <span>precificacao-ia</span>
            </div>
            <div className={c.termBody}>
              <span className={c.tp}>&gt;</span> analisar <span className={c.tres}>&quot;seu produto&quot;</span>
              <br />
              <span className={c.tok}>✓</span> custos e margem lidos
              <br />
              <span className={c.tok}>✓</span> concorrentes comparados
              <br />
              <span className={c.tok}>✓</span> 3 cenários de preço gerados
              <br />
              <span className={c.twhy}>→</span> faixa recomendada + margem
              <br />
              <span className={c.tp}>&gt;</span> <span className={c.cursor} />
            </div>
          </div>
        </div>
      </section>

      <div className={c.strip}>
        <div>
          <span className={c.k}>Preço</span>
          <span className={c.v}>
            R$ 97 <small>· projeto único</small>
          </span>
        </div>
        <div>
          <span className={c.k}>Entrega</span>
          <span className={c.v}>em até 72h</span>
        </div>
        <div>
          <span className={c.k}>Você recebe</span>
          <span className={c.v}>
            Relatório completo <small>em PDF</small>
          </span>
        </div>
        <div>
          <span className={c.k}>Atende</span>
          <span className={c.v}>
            Maringá/PR <small>e todo o Brasil</small>
          </span>
        </div>
      </div>

      <section id="recebe" className={c.secao}>
        <div className={c.wrap}>
          <div className={c.two}>
            <h2>
              O que você
              <br />
              recebe
            </h2>
            <p className={c.lead}>
              Um relatório direto, sem enrolação: onde o seu preço está, onde deveria estar e quanto sobra de margem
              em cada cenário.
            </p>
          </div>
          <div className={c.cards}>
            <div className={c.card}>
              <div className={c.n}>01</div>
              <h3>Análise de mercado e concorrência</h3>
              <p>Como o seu produto aparece na região e no Brasil, e quanto os concorrentes cobram.</p>
            </div>
            <div className={c.card}>
              <div className={c.n}>02</div>
              <h3>Leitura de custos e margem</h3>
              <p>O que o seu produto realmente custa e quanto precisa sobrar para valer a pena.</p>
            </div>
            <div className={c.card}>
              <div className={c.n}>03</div>
              <h3>Faixa de preço recomendada</h3>
              <p>Uma faixa segura para cobrar, com a margem sugerida e o raciocínio por trás de cada número.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="como" className={c.secao} style={{ paddingTop: 0 }}>
        <div className={c.wrap}>
          <div className={c.two}>
            <h2>Como funciona</h2>
            <p className={c.lead}>
              Simples: você manda os dados do seu produto, a IA cruza com o mercado e você recebe o relatório.
            </p>
          </div>
          <div className={c.steps}>
            <div className={c.step}>
              <div className={c.n}>PASSO 01</div>
              <h3>Você manda os dados</h3>
              <p>Custo do produto, margem desejada e como você vende hoje. Pelo WhatsApp, sem formulário.</p>
            </div>
            <div className={c.step}>
              <div className={c.n}>PASSO 02</div>
              <h3>A IA analisa</h3>
              <p>Compara concorrência, custos e cenários, e monta o relatório com a faixa recomendada.</p>
            </div>
            <div className={c.step}>
              <div className={c.n}>PASSO 03</div>
              <h3>Você aplica</h3>
              <p>Revê o relatório com a gente por 7 dias e ajusta o preço com segurança.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="preco" className={c.secao} style={{ paddingTop: 0 }}>
        <div className={c.wrap}>
          <div className={c.priceWrap}>
            <div>
              <div className={c.olho}>Preço fechado, sem surpresa</div>
              <h2>
                Uma análise.
                <br />
                Um preço que fecha.
              </h2>
              <p className={c.lead} style={{ marginTop: 16 }}>
                É um projeto único: você paga uma vez, recebe o relatório em até 72 horas e conta com 7 dias de
                suporte para dúvidas e ajustes.
              </p>
              <p className={`${c.nota} ${c.notaEsq}`}>
                Não pedimos senha de WhatsApp, Instagram ou banco. Nunca.
              </p>
            </div>
            <div className={c.price}>
              <div className={c.tagp}>Consultoria de precificação</div>
              <div className={c.val}>
                R$ 97 <span>/projeto</span>
              </div>
              <ul className={c.plista}>
                <li>Análise de precificação com IA</li>
                <li>Comparativo de concorrência</li>
                <li>Relatório completo de cenários</li>
                <li>Recomendação de margem ideal</li>
                <li>Suporte por 7 dias</li>
              </ul>
              <a
                className={`${c.btn} ${c.btnRed} ${c.priceBtn}`}
                href={WPP_PRECO}
                target="_blank"
                rel="noopener noreferrer"
              >
                Quero minha análise <span className={c.ar}>→</span>
              </a>
              <div className={c.nota}>Resposta no WhatsApp em horário comercial.</div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${c.final} ${c.secao}`} style={{ paddingTop: 0 }}>
        <div className={c.wrap}>
          <h2>Pronto para parar de chutar o preço?</h2>
          <p>Fale com a Márcia no WhatsApp e conte o que você vende.</p>
          <a className={`${c.btn} ${c.btnRed} ${c.lg}`} href={WPP} target="_blank" rel="noopener noreferrer">
            Falar no WhatsApp <span className={c.ar}>→</span>
          </a>
        </div>
      </section>

      <div className={c.wrap}>
        <footer className={c.rodape}>
          <span>Bside Digital Studio · Maringá/PR · na ativa desde 2008</span>
          <span>Página · Cardápio digital · Agendamento · CRM · NF-e · Sistema</span>
        </footer>
      </div>
    </div>
  );
}
