import BsideSeo from "@/components/bside/Seo";
import BsideLanding from "@/components/bside/Landing";
import OutrosServicos from "@/components/bside/OutrosServicos";

/**
 * /bside — one-page da Bside Digital Studio.
 *
 * Identidade própria (navy + ciano), sem Navbar/Footer do portfólio: o
 * _app.tsx condiciona por rota (`pathname.startsWith("/bside")`) e o
 * lib/conversaoWhatsapp.ts não intercepta os wa.me daqui.
 */
const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Quanto custa?",
      acceptedAnswer: { "@type": "Answer", text: "Página profissional R$ 397 (com o primeiro ano de hospedagem e manutenção), combo com site + cardápio ou agenda R$ 997 e sistemas com automação a partir de R$ 2.497. Página e combo em 2x sem juros; sistema em até 6x. Você aprova como vai ficar antes de pagar." },
    },
    {
      "@type": "Question",
      name: "Em quanto tempo fica pronto?",
      acceptedAnswer: { "@type": "Answer", text: "Página profissional em 3 a 5 dias úteis. Site com cardápio ou agendamento em 5 a 7 dias úteis. Sistemas sob medida: prazo combinado por escrito na proposta, antes de começar." },
    },
    {
      "@type": "Question",
      name: "Já tenho site. Faz sentido falar com vocês?",
      acceptedAnswer: { "@type": "Answer", text: "Manda o link que eu olho de graça e te falo o que dá pra melhorar, sem compromisso. Se o seu já estiver redondo, eu falo na hora e não te incomodo mais." },
    },
    {
      "@type": "Question",
      name: "Como sei que não é golpe?",
      acceptedAnswer: { "@type": "Answer", text: "A gente é o Bside Digital Studio, de Maringá, na ativa desde 2008. As duas demos desta página são feitas por nós, e no seu projeto você vê uma prévia de como vai ficar antes de pagar qualquer coisa. A gente nunca pede senha nem código de WhatsApp, Instagram ou banco." },
    },
    {
      "@type": "Question",
      name: "Preciso entender de tecnologia?",
      acceptedAnswer: { "@type": "Answer", text: "Nada. Você me conta o que o seu negócio precisa pelo WhatsApp e a gente cuida da parte técnica, da publicação e da manutenção." },
    },
    {
      "@type": "Question",
      name: "E depois que ficar pronto, vocês somem?",
      acceptedAnswer: { "@type": "Answer", text: "A página e os combos incluem os 12 primeiros meses de hospedagem e manutenção. Do 13º mês em diante continua a partir de R$ 39/mês, com atendimento no WhatsApp. A gente avisa antes de qualquer cobrança nova." },
    },
  ],
};

export default function BsidePage() {
  return (
    <>
      <BsideSeo
        title="Bside Digital Studio · Sites e sistemas em Maringá"
        description="Site pronto em até 7 dias, cardápio digital, agendamento online e automação de WhatsApp. Preço na tela e prévia antes de pagar. Atendemos Maringá e região."
        path="/bside"
        ogImage="/bside/og-lp.png"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }} />
      <BsideLanding />
      <OutrosServicos atual="/bside" />
    </>
  );
}
