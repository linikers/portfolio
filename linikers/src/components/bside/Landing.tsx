import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import s from "@/styles/bside.module.scss";
import { wa, WA_MSG } from "@/lib/bside";
import { formatarPreco, servico, valorDe } from "@/data/servicos";
import {
  BsLogo,
  CellIcon,
  CheckIcon,
  GrainOverlay,
  MobileWhatsAppBar,
  PixelCorner,
  PixelDivider,
  PixelTrail,
  WhatsAppIcon,
  type IconeNome,
} from "./Ui";

/**
 * LP one-page da Bside Digital Studio (/bside).
 * Wireframe e copy: RESPOSTA-SERVICOS-v3.md (11 seções) + textos literais de
 * RESPOSTA-CONVERSA-v3.md. Nenhum link daqui aponta para fora de /bside e demos
 * (as outras rotas do domínio têm outra oferta e outros preços).
 *
 * Preço exibido NÃO se digita aqui: vem de `src/data/servicos.ts` (fonte única).
 */

const SERVICO_PAGINA = servico("bside-pagina-profissional");
const SERVICO_VITRINE = servico("bside-vitrine-que-vende");
const SERVICO_AUTOMATICO = servico("bside-operacao-automatica");
const SERVICO_SOB_MEDIDA = servico("bside-sistema-sob-medida");

/* ------------------------------------------------------------------ */
/* Faixa "O QUE A GENTE FAZ" (9 serviços + célula de saída)             */
/* ------------------------------------------------------------------ */

interface Celula {
  icone: IconeNome;
  nome: string;
  linha: string;
  href: string;
  externo?: boolean;
  demo?: boolean;
  larga?: boolean;
  cta?: boolean;
  /** Linha de apoio extra (ex.: condição da verba de anúncios). */
  nota?: string;
}

const CELULAS: Celula[] = [
  {
    icone: "pagina",
    nome: "Página profissional",
    linha: "Sua presença no Google com botão de WhatsApp",
    href: "#precos",
  },
  {
    icone: "site",
    nome: "Site completo",
    linha: "Até 5 páginas, com a ficha do Google otimizada",
    href: "#precos",
  },
  {
    icone: "cardapio",
    nome: "Cardápio digital",
    linha: "Seu menu num link, pedido caindo no WhatsApp",
    href: "#modelos",
    demo: true,
  },
  {
    icone: "agenda",
    nome: "Agendamento online",
    linha: "O cliente marca sozinho, no horário que está livre",
    href: "#modelos",
    demo: true,
  },
  {
    icone: "automacao",
    nome: "Automação de WhatsApp",
    linha: "Respostas e lembretes no automático, pelo WhatsApp oficial",
    href: "#precos",
  },
  {
    icone: "sistema",
    nome: "Sistemas com painel",
    linha: "Clientes, produtos e relatórios num lugar só",
    href: "#precos",
  },
  {
    icone: "hospedagem",
    nome: "Hospedagem e manutenção",
    linha: "A gente cuida do site no ar, você cuida do negócio",
    href: "#precos",
  },
  // Célula nova desta rodada: tráfego pago entrou no escopo.
  // PREÇO A DEFINIR pelo dono: não exibir valor para anúncios até ratificação.
  // CTA literal: "quero saber sobre os anúncios".
  {
    icone: "anuncios",
    nome: "Anúncios no Google e Facebook",
    linha: "Tráfego pago para alcançar quem já está procurando",
    nota: "A verba é paga por você direto ao Google e ao Facebook; a gente cuida da campanha.",
    href: wa(WA_MSG.anuncios),
    externo: true,
  },
  // Célula nova desta rodada: painel de marketing com IA vendido como serviço.
  // PREÇO A DEFINIR pelo dono: não exibir valor para o painel até ratificação.
  // CTA literal: "quero conhecer o painel".
  {
    icone: "painel",
    nome: "Painel de marketing com IA",
    linha: "Campanhas, clientes e resultados num painel só",
    href: wa(WA_MSG.painelIa),
    externo: true,
    larga: true,
  },
  // Célula nova (adendo do dono): emissão de notas fiscais para negócios.
  // PREÇO A DEFINIR pelo dono: não exibir valor para emissão de notas até ratificação.
  // CTA literal do dono, roteando para o WhatsApp como as demais.
  {
    icone: "notas",
    nome: "Emissão de notas fiscais",
    linha: "Nota fiscal de serviço para o seu negócio, quando você precisar",
    href: wa(WA_MSG.notasFiscais),
    externo: true,
  },
  {
    icone: "mais",
    nome: "Não achou?",
    linha: "Me conta o que o seu negócio precisa. A gente monta.",
    href: wa(WA_MSG.naoAchou),
    externo: true,
    cta: true,
  },
];

const CONFIANCA = [
  { num: "7 dias", linha: "é o prazo máximo até o seu site estar no ar" },
  {
    num: "12 meses",
    linha: "de hospedagem e manutenção inclusos na página e nos combos",
  },
  { num: "Desde 2008", linha: "fazendo sites e sistemas para negócio local" },
  {
    num: "Maringá e região",
    linha: "atendemos Rolândia, Londrina, Cambé e Mandaguari também",
  },
];

const PASSOS = [
  {
    num: "01",
    titulo: "Você chama no WhatsApp",
    linha: "Me conta o seu negócio e o que precisa. Sem formulário.",
  },
  {
    num: "02",
    titulo: "Eu monto e você vê a prévia",
    linha: "Você aprova como vai ficar antes de pagar qualquer coisa.",
  },
  {
    num: "03",
    titulo: "No ar em poucos dias",
    linha: "Aprova, paga e o site entra no ar com endereço próprio.",
  },
];

const SERVICOS_RODAPE = [
  { nome: "Página profissional", href: "#precos" },
  { nome: "Site completo", href: "#precos" },
  { nome: "Cardápio digital", href: "#modelos" },
  { nome: "Agendamento online", href: "#modelos" },
  { nome: "Automação de WhatsApp", href: "#precos" },
  { nome: "Sistemas com painel", href: "#precos" },
  { nome: "Anúncios no Google e Facebook", href: "#o-que-fazemos" },
  { nome: "Painel de marketing com IA", href: "#o-que-fazemos" },
  { nome: "Emissão de notas fiscais", href: "#o-que-fazemos" },
  { nome: "Hospedagem e manutenção", href: "#precos" },
];

/* ------------------------------------------------------------------ */
/* Seções                                                              */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <header className={s.header}>
      <div className={`${s.container} ${s.headerInner}`}>
        <Link href="/bside" className={s.logoLink} aria-label="Bside Digital Studio">
          <BsLogo size={176} variant="mark" />
        </Link>
        <span className={s.headerLinha}>
          Sites e sistemas · Maringá/PR · desde 2008
        </span>
        <a
          className={`${s.btn} ${s.btnPrimary} ${s.btnSmall}`}
          href={wa(WA_MSG.geral)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          Falar no WhatsApp
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const stageRef = useRef<HTMLElement | null>(null);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const [sceneBeat, setSceneBeat] = useState(0);
  const lastBeat = useRef(0);

  useEffect(() => {
    const stage = stageRef.current;
    const scene = sceneRef.current;
    if (!stage || !scene) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let active = true;

    const updateScene = () => {
      if (
        frame ||
        !active ||
        motionPreference.matches ||
        document.visibilityState !== "visible"
      ) {
        return;
      }

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (!active) return;

        const rect = stage.getBoundingClientRect();
        const travel = Math.max(stage.offsetHeight - window.innerHeight, 1);
        const progress = Math.min(1, Math.max(0, -rect.top / travel));
        const compact = window.innerWidth < 640;
        const amplitude = compact ? 3 : 6;
        const swing = amplitude * Math.sin(progress * Math.PI * 2) * (1 - progress * 0.35);

        scene.style.setProperty("--screen-x", `${(compact ? -8 : -18) * (1 - progress)}px`);
        scene.style.setProperty("--screen-scale", `${(0.97 + progress * 0.03).toFixed(3)}`);
        scene.style.setProperty("--swing", `${swing.toFixed(2)}deg`);
        scene.style.setProperty("--sign-alpha", `${Math.max(0.2, 1 - progress * 0.8).toFixed(2)}`);

        const nextBeat = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
        if (nextBeat !== lastBeat.current) {
          lastBeat.current = nextBeat;
          setSceneBeat(nextBeat);
        }
      });
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        updateScene();
      } else if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        scene.style.setProperty("--screen-x", "0px");
        scene.style.setProperty("--screen-scale", "1");
        scene.style.setProperty("--swing", "0deg");
        scene.style.setProperty("--sign-alpha", "1");
        setSceneBeat(0);
      } else {
        updateScene();
      }
    };

    window.addEventListener("scroll", updateScene, { passive: true });
    window.addEventListener("resize", updateScene);
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionPreference.addEventListener("change", onMotionChange);
    updateScene();

    return () => {
      active = false;
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScene);
      window.removeEventListener("resize", updateScene);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionPreference.removeEventListener("change", onMotionChange);
    };
  }, []);

  const sceneLabels = [
    <>O cliente <strong>encontra</strong> o negócio.</>,
    <>Entende o que você <strong>oferece</strong>.</>,
    <>E chama você no <strong>WhatsApp</strong>.</>,
  ];

  return (
    <section className={s.heroStage} id="topo" ref={stageRef}>
      <div className={s.heroPin}>
        <PixelCorner />
        <div className={s.scanlines} aria-hidden="true" />
        <div className={`${s.container} ${s.heroInner} ${s.heroGrade}`}>
          <div className={s.heroTexto}>
            <p className={s.kicker}>Sites, cardápio e agenda · Maringá e região</p>
            <h1 className={s.h1}>
              <span className={s.heroHeadlineLine}>Seu site no ar</span>
              <span className={s.heroHeadlineLine}>
                em <span className={s.destaque}>7 dias.</span>
              </span>
            </h1>
            <p className={s.heroSub}>
              Sites, cardápio digital, agenda e automação no WhatsApp. Você vê a prévia e aprova antes de pagar.
            </p>
            <div className={s.heroAcoes}>
              <div>
                <a
                  className={`${s.btn} ${s.btnPrimary} ${s.btnGrande}`}
                  href={wa(WA_MSG.geral)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  Falar no WhatsApp
                </a>
                <p className={s.btnMicro}>
                  <strong>Resposta no mesmo dia</strong>, de segunda a sexta. Sem
                  compromisso.
                </p>
                <p className={s.btnMicro}>
                  Quem te responde no WhatsApp é a Márcia, do nosso time.
                </p>
              </div>
            </div>
            <a className={s.heroLink} href="#modelos">
              Ver modelos por segmento ↓
            </a>
          </div>

          <div className={s.heroVisual}>
            <div
              className={s.heroScene}
              ref={sceneRef}
              aria-hidden="true"
            >
              <div className={s.siteScreen} data-ui>
                <div className={s.screenFrame}>
                  <div className={s.screenTop} aria-hidden="true">
                    <i className={s.screenDot} />
                    <i className={s.screenDot} />
                    <i className={s.screenDot} />
                  </div>
                  <div className={s.screenView}>
                    <div className={s.screenBrand}>
                      <span>SEU NEGÓCIO</span>
                      <span>MARINGÁ · PR</span>
                    </div>
                    <h2 className={s.screenTitle}>Um bom começo.</h2>
                    <p className={s.screenCopy}>
                      Serviços e horários.
                    </p>
                    <span className={s.screenCta}>Falar no WhatsApp</span>
                  </div>
                </div>
              </div>
              <div className={s.pendulum} aria-hidden="true">
                <span className={s.pendulumLine} />
                <span className={s.pendulumSign}>
                  <small>PRÉVIA</small>
                  <strong>ANTES</strong>
                  <strong>DE PAGAR</strong>
                </span>
              </div>
            </div>
            <p className={s.sceneLabel} aria-hidden="true">
              {sceneLabels[sceneBeat]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Confianca() {
  return (
    <section className={s.confianca} id="confianca" data-bside-reveal>
      <div className={s.container}>
        <p className={s.kicker}>Por que dá pra confiar</p>
        <div className={s.confiancaGrade}>
          {CONFIANCA.map((item) => (
            <div className={s.confiancaItem} key={item.num}>
              <span className={s.confiancaNum}>{item.num}</span>
              <span className={s.confiancaLinha}>{item.linha}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={s.container}>
        <PixelDivider />
      </div>
    </section>
  );
}

function OQueFazemos() {
  return (
    <section className={s.fazemos} id="o-que-fazemos" data-bside-reveal>
      <div className={s.container}>
        <p className={s.kicker}>O que a gente faz</p>
        <h2 className={s.h2}>Do site à automação: tudo na mesma casa.</h2>
        <p className={s.sub}>Dez serviços, uma conversa só.</p>
        <div className={s.celulas}>
          {CELULAS.map((celula, index) => (
            <a
              key={celula.nome}
              data-bside-reveal
              style={{ "--bside-reveal-delay": `${(index % 4) * 55}ms` } as CSSProperties}
              className={`${s.celula} ${celula.larga ? s.celulaLarga : ""} ${
                celula.cta ? s.celulaCta : ""
              }`}
              href={celula.href}
              {...(celula.externo
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <span className={s.celulaTopo}>
                <CellIcon nome={celula.icone} />
                {celula.demo ? <span className={s.tagDemo}>Demo</span> : null}
              </span>
              <span className={s.celulaNome}>{celula.nome}</span>
              <span className={s.celulaLinha}>{celula.linha}</span>
              {celula.nota ? (
                <span className={s.celulaNota}>{celula.nota}</span>
              ) : null}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Modelos() {
  const galleryRef = useRef<HTMLDivElement | null>(null);

  const scrollGallery = (direction: -1 | 1) => {
    const gallery = galleryRef.current;
    if (!gallery) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gallery.scrollBy({
      left: direction * Math.min(gallery.clientWidth * 0.78, 440),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section className={s.modelos} id="modelos" data-bside-reveal>
      <div className={s.container}>
        <p className={s.kicker}>Modelos</p>
        <h2 className={s.h2}>Toque no modelo. É assim que o seu vai funcionar.</h2>
        <p className={s.sub}>
          Demos feitas por nós, com dados e fotos de exemplo. Abra no celular, sem baixar nada.
        </p>
        <div className={s.galleryToolbar}>
          <p>Arraste para explorar. São demonstrações, não projetos de clientes.</p>
          <div className={s.galleryArrows} aria-label="Controles da galeria">
            <button type="button" className={s.galleryArrow} aria-controls="modelos-galeria" aria-label="Voltar modelos" onClick={() => scrollGallery(-1)}>
              ←
            </button>
            <button type="button" className={s.galleryArrow} aria-controls="modelos-galeria" aria-label="Avançar modelos" onClick={() => scrollGallery(1)}>
              →
            </button>
          </div>
        </div>
        <div
          className={s.modelosGrade}
          id="modelos-galeria"
          ref={galleryRef}
          role="region"
          aria-label="Galeria horizontal de modelos Bside"
          tabIndex={0}
        >
          <article className={s.modeloCard} data-bside-reveal style={{ "--bside-reveal-delay": "0ms" } as CSSProperties}>
            <div className={s.phone} aria-hidden="true">
              <div className={s.phoneTopo}>
                <span>Navalha &amp; Cia</span>
                <span className={s.phonePonto} />
              </div>
              <div className={s.phoneLinha}>
                <span>Corte</span>
                <span>R$ 45</span>
              </div>
              <div className={s.phoneLinha}>
                <span>Barba</span>
                <span>R$ 35</span>
              </div>
              <div className={s.phoneHoras}>
                <span className={s.phoneHora}>09:00</span>
                <span className={`${s.phoneHora} ${s.phoneHoraOn}`}>15:00</span>
                <span className={s.phoneHora}>16:30</span>
              </div>
              <div className={s.phoneBotao}>Agendar</div>
            </div>
            <h3 className={s.h3}>Agenda de barbearia</h3>
            <p className={s.modeloTexto}>
              Marcação em 20 segundos, com lembrete no WhatsApp de quem ia esquecer.
            </p>
            <div className={s.modeloAcoes}>
              <Link className={`${s.btn} ${s.btnPrimary} ${s.btnSmall}`} href="/bside/agenda-demo">
                Testar a agenda
              </Link>
              <a className={`${s.btn} ${s.btnContorno} ${s.btnSmall}`} href={wa(WA_MSG.cardAgenda)} target="_blank" rel="noopener noreferrer">
                Quero uma assim
              </a>
            </div>
          </article>

          <article className={s.modeloCard} data-bside-reveal style={{ "--bside-reveal-delay": "70ms" } as CSSProperties}>
            <div className={s.phone} aria-hidden="true">
              <div className={s.phoneTopo}>
                <span>Pizzaria Meia Lua</span>
                <span className={s.phoneAberto}>Aberto</span>
              </div>
              <div className={s.phoneLinha}>
                <span>Margherita</span>
                <span>R$ 42</span>
              </div>
              <div className={s.phoneLinha}>
                <span>Calabresa</span>
                <span>R$ 45</span>
              </div>
              <div className={s.phoneLinha}>
                <span>Quatro queijos</span>
                <span>R$ 49</span>
              </div>
              <div className={s.phoneBotao}>Pedir no WhatsApp</div>
            </div>
            <h3 className={s.h3}>Cardápio de restaurante</h3>
            <p className={s.modeloTexto}>
              Menu completo em um toque, com o pedido chegando formatado no WhatsApp.
            </p>
            <div className={s.modeloAcoes}>
              <Link className={`${s.btn} ${s.btnPrimary} ${s.btnSmall}`} href="/bside/cardapio-demo">
                Abrir o cardápio
              </Link>
              <a className={`${s.btn} ${s.btnContorno} ${s.btnSmall}`} href={wa(WA_MSG.cardCardapio)} target="_blank" rel="noopener noreferrer">
                Quero um assim
              </a>
            </div>
          </article>

          <article className={s.modeloCard} data-bside-reveal style={{ "--bside-reveal-delay": "140ms" } as CSSProperties}>
            <div className={s.modeloImagem}>
              <img
                src="/bside/pousada/modelo/assets/galeria-03.jpg"
                alt="Foto de exemplo do ofurô no modelo de pousada Refúgio Terra Alta"
                width="1024"
                height="576"
                loading="lazy"
              />
              <span className={s.modeloRipple} aria-hidden="true" />
            </div>
            <h3 className={s.h3}>Site para pousada</h3>
            <p className={s.modeloTexto}>
              Acomodações, galeria, mapa e consulta de disponibilidade em uma página.
            </p>
            <p className={s.modeloNota}>Foto e pousada de exemplo.</p>
            <div className={s.modeloAcoes}>
              <a
                className={`${s.btn} ${s.btnPrimary} ${s.btnSmall}`}
                href={wa("Oi, Márcia! Quero um site assim para a minha pousada.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Quero um site assim
              </a>
            </div>
          </article>

          <article className={s.modeloCard} data-bside-reveal style={{ "--bside-reveal-delay": "210ms" } as CSSProperties}>
            <div className={s.segmentos} aria-hidden="true">
              <span className={s.segmentoChip}>Pet shop</span>
              <span className={s.segmentoChip}>Clínica</span>
              <span className={s.segmentoChip}>Oficina</span>
              <span className={`${s.segmentoChip} ${s.segmentoChipVazio}`}>Loja</span>
            </div>
            <h3 className={s.h3}>Seu segmento</h3>
            <p className={s.modeloTexto}>
              Pet shop, clínica, oficina, loja: o modelo muda, o padrão é o mesmo. Me conta o seu caso que eu mostro o que faz sentido.
            </p>
            <div className={s.modeloAcoes}>
              <a className={`${s.btn} ${s.btnPrimary} ${s.btnSmall}`} href={wa(WA_MSG.cardSegmento)} target="_blank" rel="noopener noreferrer">
                Falar no WhatsApp
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Precos() {
  return (
    <section className={s.precos} id="precos" data-bside-reveal>
      <div className={s.container}>
        <p className={s.kicker}>Preços</p>
        <h2 className={s.h2}>Preço na tela, sem enrolação.</h2>
        <p className={s.sub}>
          Três formas de começar, do primeiro passo ao automático. Em todas,
          você aprova como vai ficar antes de pagar.
        </p>

        <div className={s.precosGrade}>
          <article className={s.precoCard} data-bside-reveal style={{ "--bside-reveal-delay": "0ms" } as CSSProperties}>
            <div className={s.precoTopo}>
              <p className={s.precoLabel}>Para começar</p>
            </div>
            <h3 className={s.h3}>Página profissional</h3>
            <p className={s.precoSub}>
              Uma página no ar, no Google, com botão para o seu WhatsApp.
            </p>
            <p className={s.precoValor}>{valorDe(SERVICO_PAGINA.id)}</p>
            <p className={s.precoPagamento}>em até 2x, sem juros</p>
            <ul className={s.precoLista}>
              <li>
                <CheckIcon />
                1 página no ar com fotos, serviços, horários, endereço e mapa
              </li>
              <li>
                <CheckIcon />
                Botão de WhatsApp fixo na página
              </li>
              <li>
                <CheckIcon />
                Domínio próprio e ficha do Google atualizada
              </li>
              <li>
                <CheckIcon />
                Hospedagem e manutenção do 1º ano inclusas
              </li>
            </ul>
            {/* Recorrência visível de propósito; R$ 39/mês aguarda ratificação final do dono. */}
            <p className={s.precoRecorrencia}>Do 13º mês: {formatarPreco(SERVICO_PAGINA.recorrencia?.valor || 0)}/mês</p>
            <p className={s.precoPrazo}>Prazo: 3 a 5 dias úteis</p>
            <a
              className={`${s.btn} ${s.btnPrimary} ${s.btnBloco}`}
              href={wa(WA_MSG.card1)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Começar com essa
            </a>
          </article>

          <article className={`${s.precoCard} ${s.precoDestaque}`} data-bside-reveal style={{ "--bside-reveal-delay": "80ms" } as CSSProperties}>
            <span className={s.selo}>Recomendado</span>
            <p className={s.precoLabel}>Para o dia a dia</p>
            <h3 className={s.h3}>Vitrine que Vende</h3>
            <p className={s.precoSub}>
              Site completo com cardápio digital ou agenda online, e 1 ano de
              manutenção.
            </p>
            <p className={s.precoValor}>{valorDe(SERVICO_VITRINE.id)}</p>
            <p className={s.precoPagamento}>em até 2x, sem juros</p>
            <ul className={s.precoLista}>
              <li>
                <CheckIcon />
                Site completo, até 5 páginas
              </li>
              <li>
                <CheckIcon />
                Cardápio digital OU agendamento online: você escolhe
              </li>
              <li>
                <CheckIcon />
                Ficha do Google otimizada
              </li>
              <li>
                <CheckIcon />
                12 meses de hospedagem e manutenção inclusos
              </li>
              <li>
                <CheckIcon />
                1 rodada de ajustes depois de publicado
              </li>
            </ul>
            <p className={s.precoRecorrencia}>Do 13º mês: {formatarPreco(SERVICO_VITRINE.recorrencia?.valor || 0)}/mês</p>
            <p className={s.precoPrazo}>Prazo: 5 a 7 dias úteis</p>
            <p className={s.btnMicro}>
              Você confirma tudo no WhatsApp, sem compromisso.
            </p>
            <a
              className={`${s.btn} ${s.btnPrimary} ${s.btnBloco}`}
              href={wa(WA_MSG.card2)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Quero esse combo
            </a>
          </article>

          <article className={s.precoCard} data-bside-reveal style={{ "--bside-reveal-delay": "160ms" } as CSSProperties}>
            <div className={s.precoTopo}>
              <p className={s.precoLabel}>Para crescer</p>
            </div>
            <h3 className={s.h3}>Operação no Automático</h3>
            <p className={s.precoSub}>
              Sistema com painel, agenda, cardápio e WhatsApp automático em um
              lugar só.
            </p>
            <p className={s.precoValor}>
              <span className={s.precoDe}>a partir de</span>
              {valorDe(SERVICO_AUTOMATICO.id)}
            </p>
            <p className={s.precoPagamento}>em até 6x, sem juros</p>
            <ul className={s.precoLista}>
              <li>
                <CheckIcon />
                Sistema com painel: clientes, produtos e relatórios
              </li>
              <li>
                <CheckIcon />
                Agendamento, cardápio e automação no WhatsApp oficial
              </li>
              <li>
                <CheckIcon />
                Treinamento de 1 hora
              </li>
              <li>
                <CheckIcon />
                12 meses de manutenção com prioridade
              </li>
            </ul>
            <p className={s.precoRecorrencia}>
              Do 13º mês: {formatarPreco(SERVICO_AUTOMATICO.recorrencia?.valor || 0)}/mês. Mensagens automáticas cobradas à parte, a
              preço de custo.
            </p>
            <p className={s.precoPrazo}>Prazo: combinado por escrito na proposta</p>
            <a
              className={`${s.btn} ${s.btnPrimary} ${s.btnBloco}`}
              href={wa(WA_MSG.card3)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Pedir uma proposta
            </a>
          </article>
        </div>

        <div className={s.precoLinhas}>
          <PixelDivider />
          <p className={s.precoLinha}>
            Só precisa de um sistema sob medida, com painel e cadastros? A
            partir de {valorDe(SERVICO_SOB_MEDIDA.id)}, com escopo fechado em proposta.{" "}
            <a
              href={wa(WA_MSG.linhaSistema)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar no WhatsApp
            </a>
          </p>
          <p className={s.precoLinha}>
            Ou é só um módulo: página, cardápio ou agenda avulsos? Também
            fazemos.{" "}
            <a
              href={wa(WA_MSG.linhaModulos)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar no WhatsApp
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

function ComoFunciona() {
  return (
    <section className={s.como} id="como-funciona" data-bside-reveal>
      <div className={s.container}>
        <p className={s.kicker}>Como funciona</p>
        <ol className={s.passos}>
          {PASSOS.map((passo, indice) => (
            <li className={s.passo} key={passo.num} data-bside-reveal style={{ "--bside-reveal-delay": `${indice * 70}ms` } as CSSProperties}>
              <span className={s.passoNum}>{passo.num}</span>
              <h3 className={s.h3}>{passo.titulo}</h3>
              <p className={s.passoLinha}>{passo.linha}</p>
              {indice < PASSOS.length - 1 ? (
                <svg
                  className={s.passoSeta}
                  width="44"
                  height="12"
                  viewBox="0 0 44 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="6"
                    x2="34"
                    y2="6"
                    stroke="#00B8E6"
                    strokeOpacity=".45"
                  />
                  <path d="M34 1.5 44 6l-10 4.5z" fill="#00B8E6" />
                </svg>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Compromissos() {
  return (
    <section className={s.compromissos} id="compromissos" data-bside-reveal>
      <div className={s.container}>
        <p className={s.kicker}>Nosso compromisso</p>
        <ul className={s.compromissosLista} data-bside-reveal>
          <li>
            <CheckIcon />
            Escopo escrito antes de qualquer pagamento: você sabe exatamente o
            que recebe.
          </li>
          <li>
            <CheckIcon />
            Prévia mostrada antes de fechar qualquer coisa.
          </li>
          <li className={s.compromissoAlta}>
            <CheckIcon />
            Nunca pedimos senha nem código de WhatsApp, Instagram ou banco.
          </li>
          <li>
            <CheckIcon />
            No WhatsApp quem responde é gente: no mesmo dia, de segunda a
            sexta.
          </li>
        </ul>
      </div>
    </section>
  );
}

const FAQ = [
  {
    q: "Quanto custa?",
    a: (
      <>
        Está logo acima: R$ 397 a página profissional (com o primeiro ano de
        hospedagem e manutenção), R$ 997 o combo com site + cardápio ou agenda,
        e a partir de R$ 2.497 os sistemas com automação. Página e combo em 2x
        sem juros; sistema em até 6x. E você aprova como vai ficar antes de
        pagar.
      </>
    ),
  },
  {
    q: "Em quanto tempo fica pronto?",
    a: (
      <>
        Página profissional em 3 a 5 dias úteis. Site com cardápio ou
        agendamento em 5 a 7 dias úteis. Sistemas sob medida: prazo combinado
        por escrito na proposta, antes de começar.
      </>
    ),
  },
  {
    q: "Já tenho site. Faz sentido falar com vocês?",
    a: (
      <>
        Manda o link que eu olho de graça e te falo o que dá pra melhorar, sem
        compromisso. Se o seu já estiver redondo, eu falo na hora e não te
        incomodo mais.
      </>
    ),
  },
  {
    q: "Como sei que não é golpe?",
    a: (
      <>
        Pergunta justa. A gente é o Bside Digital Studio, de Maringá, na ativa
        desde 2008. Você não precisa acreditar na gente por conta própria: as
        duas demos desta página são feitas por nós (
        <Link className={s.linkInline} href="/bside/agenda-demo">
          abrir a agenda
        </Link>{" "}
        ·{" "}
        <Link className={s.linkInline} href="/bside/cardapio-demo">
          abrir o cardápio
        </Link>
        ), e no seu projeto você vê uma prévia de como vai ficar antes de pagar
        qualquer coisa. E um combinado importante: a gente nunca pede senha nem
        código de WhatsApp, Instagram ou banco. Se alguém pedir em nosso nome,
        não somos nós.
      </>
    ),
  },
  {
    q: "Preciso entender de tecnologia?",
    a: (
      <>
        Nada. Você me conta o que o seu negócio precisa pelo WhatsApp e a gente
        cuida da parte técnica, da publicação e da manutenção.
      </>
    ),
  },
  {
    q: "E depois que ficar pronto, vocês somem?",
    a: (
      <>
        A página e os combos incluem os 12 primeiros meses de hospedagem e
        manutenção. Do 13º mês em diante continua a partir de R$ 39/mês, com
        atendimento no WhatsApp. A gente avisa antes de qualquer cobrança nova.
      </>
    ),
  },
];

function Faq() {
  return (
    <section className={s.faq} id="faq" data-bside-reveal>
      <div className={s.container}>
        <p className={s.kicker}>Perguntas frequentes</p>
        <div className={s.faqLista}>
          {FAQ.map((item) => (
            <details className={s.faqItem} key={item.q} data-bside-reveal>
              <summary className={s.faqPergunta}>
                <span>{item.q}</span>
                <span className={s.faqMarcador} aria-hidden="true" />
              </summary>
              <p className={s.faqResposta}>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaFinal() {
  return (
    <section className={s.cta} id="orcamento">
      <div className={s.scanlinesEscuro} aria-hidden="true" />
      <div className={`${s.container} ${s.ctaInterno}`} data-bside-reveal>
        <h2 className={s.ctaTitulo}>Me chama no WhatsApp e tira a ideia do papel.</h2>
        <p className={s.ctaSub}>
          Sem compromisso: você diz o que precisa, eu passo o valor e mostro a
          prévia.
        </p>
        <a
          className={`${s.btn} ${s.btnNavy} ${s.btnGrande}`}
          href={wa(WA_MSG.ctaFinal)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          Falar no WhatsApp
        </a>
        <p className={s.ctaMicro}>Resposta no mesmo dia, de segunda a sexta.</p>
      </div>
      <div className={s.ctaSaida} aria-hidden="true">
        <PixelTrail variant="white" />
      </div>
    </section>
  );
}

function Rodape() {
  return (
    <footer className={s.rodape} id="contato">
      <div className={s.container}>
        <PixelDivider />
      </div>
      <div className={`${s.container} ${s.rodapeGrade}`}>
        <div>
          <BsLogo size={168} />
          <p className={s.rodapeNota}>© 2026 Bside Digital Studio · Maringá/PR</p>
          <p className={s.rodapeNota2}>Na ativa desde 2008</p>
        </div>
        <nav aria-label="Serviços da Bside">
          <p className={s.rodapeTitulo}>Serviços</p>
          <ul className={s.rodapeLista}>
            {SERVICOS_RODAPE.map((servico) => (
              <li key={servico.nome}>
                <a href={servico.href}>{servico.nome}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className={s.rodapeTitulo}>Contato</p>
          <a
            className={`${s.btn} ${s.btnPrimary} ${s.btnSmall}`}
            href={wa(WA_MSG.geral)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Falar no WhatsApp
          </a>
          <p className={s.rodapeNota}>Seg a sex, 9h às 18h</p>
          <p className={s.rodapeNota2}>
            Atendemos Maringá, Rolândia, Londrina, Cambé e Mandaguari.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function BsideLanding() {
  return (
    <div className={s.root}>
      <GrainOverlay />
      <Header />
      <main>
        <Hero />
        <Confianca />
        <OQueFazemos />
        <Modelos />
        <Precos />
        <ComoFunciona />
        <Compromissos />
        <Faq />
        <CtaFinal />
      </main>
      <Rodape />
      <MobileWhatsAppBar />
    </div>
  );
}
