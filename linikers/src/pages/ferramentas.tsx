import { Container, Typography, Box, Grid2, Card, CardContent, Chip, keyframes, Button } from "@mui/material";
import BoxGitDefault from "@/components/BoxGitDefault";
import BoxDev from "@/components/BoxDev";
import { motion } from "framer-motion";
import { WHATSAPP_NUMERO } from "@/lib/conversaoWhatsapp";
import SEO from "@/components/SEO";

/** CTA desta página: quem lê a stack é cliente em potencial — sem botão, o clique morre aqui. */
const LINK_WHATSAPP = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(
  "Quero essa stack no meu projeto"
)}`;
import {
  DiJsBadge, DiCss3, DiLinux, DiDocker, DiGithub, DiMongodb,
  DiSass, DiPostgresql, DiReact, DiHtml5, DiScrum, DiUbuntu,
} from "react-icons/di";
import { TbBrandTypescript, TbBrandNextjs } from "react-icons/tb";
import {
  Code, Storage, Cloud, Palette, DataObject, Terminal,
} from "@mui/icons-material";

const icons: Record<string, any> = {
  js: DiJsBadge, ts: TbBrandTypescript, next: TbBrandNextjs, react: DiReact,
  docker: DiDocker, github: DiGithub, html: DiHtml5, css: DiCss3,
  linux: DiLinux, mongo: DiMongodb, postgres: DiPostgresql, sass: DiSass,
  scrum: DiScrum, ubuntu: DiUbuntu,
};

const skillCards = [
  { title: "Frontend", desc: "Next.js, React, TypeScript, MUI, Tailwind, HTML5, CSS3, Sass", icon: <Code />, color: "var(--accent)" },
  { title: "Backend", desc: "Express 5, Node.js, REST APIs, TypeORM, Prisma, PostgreSQL, MongoDB", icon: <Storage />, color: "var(--accent)" },
  { title: "DevOps", desc: "Docker, Kubernetes (EKS), Helm, CI/CD, Linux, Ubuntu Server", icon: <Cloud />, color: "#f59e0b" },
  { title: "Design", desc: "Figma, UI/UX, Design Systems, Impeccable, glassmorphism, dark themes", icon: <Palette />, color: "#ec4899" },
  { title: "Blockchain", desc: "Solidity, Web3.js, MetaMask, Hardhat, Sepolia testnet, ERC20", icon: <DataObject />, color: "#10b981" },
  { title: "CLI/Tools", desc: "Git, GitHub, npm, PM2, Vercel, Cloudinary, RabbitMQ, Scrum", icon: <Terminal />, color: "var(--accent)" },
];

const scrollAnim = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

export default function Ferramentas() {
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <SEO
        title="Ferramentas e stack técnica"
        description="A stack que uso para entregar sites e sistemas: Next.js, React, TypeScript, Node, PostgreSQL, Docker, Kubernetes e automação de WhatsApp."
        canonical="https://linikers.cloud/ferramentas"
      />
      <Typography component="h1" variant="h2" sx={{ fontFamily: "inherit", fontWeight: 900, mb: 1, fontSize: { xs: "1.5rem", md: "2rem" } }}>
        ferramentas/
      </Typography>
      <Typography variant="body1" sx={{ color: "text.secondary", fontFamily: "inherit", fontSize: "0.85rem", mb: 6 }}>
        $ which dev && dpkg -l | grep skill
      </Typography>

      <Box sx={{ mb: 6, display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
        <Button
          href={LINK_WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          variant="contained"
          sx={{
            bgcolor: "var(--accent)",
            color: "var(--accent-contrast)",
            fontFamily: "inherit",
            fontWeight: 600,
            "&:hover": { bgcolor: "var(--accent)" },
          }}
        >
          QUERO ESSA STACK NO MEU PROJETO
        </Button>
        <Typography sx={{ color: "text.secondary", fontFamily: "inherit", fontSize: "0.8rem" }}>
          orçamento em 24h no WhatsApp
        </Typography>
      </Box>

      {/* Produto: CRM */}
      <Box
        sx={{
          mb: 6,
          p: 3,
          border: "1px solid var(--border)",
          background: "var(--surface)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Box>
          <Typography sx={{ fontFamily: "inherit", fontSize: "0.6rem", letterSpacing: 3, color: "var(--accent)", textTransform: "uppercase", mb: 0.5 }}>
            ◆ produto
          </Typography>
          <Typography sx={{ fontFamily: "inherit", fontWeight: 700, fontSize: "1.1rem", color: "var(--text)", mb: 0.5 }}>
            CRM WhatsApp com IA
          </Typography>
          <Typography sx={{ fontFamily: "inherit", fontSize: "0.8rem", color: "text.secondary" }}>
            Atendimento, funil e Pix no mesmo lugar. A Márcia atende e você fecha.
          </Typography>
        </Box>
        <Button
          href="/bside/crm"
          variant="contained"
          sx={{
            bgcolor: "var(--accent)",
            color: "var(--accent-contrast)",
            fontFamily: "inherit",
            fontWeight: 600,
            whiteSpace: "nowrap",
            "&:hover": { bgcolor: "var(--accent)" },
          }}
        >
          VER O CRM →
        </Button>
      </Box>

      {/* Skill Cards */}
      <Grid2 container spacing={3} sx={{ mb: 6 }}>
        {skillCards.map((card) => (
          <Grid2 key={card.title} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card
              sx={{
                height: "100%",
                background: "var(--surface)",
                backdropFilter: "blur(8px)",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 3,
                transition: "all 0.25s",
                "&:hover": {
                  borderColor: card.color,
                  transform: "translateY(-2px)",
                  boxShadow: `0 4px 20px ${card.color}10`,
                },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ color: card.color, mb: 1.5 }}>{card.icon}</Box>
                <Typography variant="h6" sx={{ fontFamily: "inherit", fontWeight: 700, fontSize: "0.9rem", mb: 1 }}>
                  {card.title}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.8rem", lineHeight: 1.6 }}>
                  {card.desc}
                </Typography>
              </CardContent>
            </Card>
          </Grid2>
        ))}
      </Grid2>

      {/* GitHub Stats */}
      <Box
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 3,
          background: "var(--surface)",
          border: "1px solid",
          borderColor: "divider",
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <BoxGitDefault />
      </Box>

      {/* Dev Badges */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 6 }}>
        <BoxDev />
      </Box>

      {/* Scrolling Tech Icons */}
      <Box sx={{ overflow: "hidden", whiteSpace: "nowrap", py: 3, borderTop: "1px solid", borderBottom: "1px solid", borderColor: "divider" }}>
        <Box sx={{ display: "inline-flex", animation: `${scrollAnim} 40s linear infinite`, gap: 3 }}>
          {[...Object.entries(icons), ...Object.entries(icons)].map(([name, Icon], i) => (
            <motion.div key={i} whileHover={{ scale: 1.2 }} style={{ display: "inline-flex" }}>
              <Box sx={{ color: "text.secondary", "&:hover": { color: "primary.main" }, transition: "color 0.2s", fontSize: 40 }}>
                <Icon size={40} />
              </Box>
            </motion.div>
          ))}
        </Box>
      </Box>
    </Container>
  );
}
