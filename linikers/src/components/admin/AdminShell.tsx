"use client";

// src/components/admin/AdminShell.tsx
/**
 * Casca do centro de controle (/admin/**): menu lateral agrupado + área de conteúdo.
 *
 * Por que existe: o /admin era uma grade de 8 cards sem navegação — para ir de uma
 * página a outra só digitando a URL. Aqui o menu passa a ser a navegação real e
 * agrupa por ASSUNTO (hoje, marketing, vendas, produção, automação, sistema), não
 * por ordem de criação das páginas.
 *
 * O agrupamento também é o índice do que ainda falta: itens com `pendente: true`
 * aparecem desabilitados com a etiqueta "em breve", então ninguém procura uma tela
 * que não existe.
 */
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  AppBar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  Home as HomeIcon,
  Insights as InsightsIcon,
  Campaign as CampaignIcon,
  Groups as GroupsIcon,
  Inventory2 as InventoryIcon,
  Store as StoreIcon,
  Terminal as TerminalIcon,
  Receipt as ReceiptIcon,
  SmartToy as AgentIcon,
  Schedule as ScheduleIcon,
  ViewKanban as KanbanIcon,
  Chat as ChatIcon,
  Extension as ExtensionIcon,
  Logout as LogoutIcon,
} from "@mui/icons-material";

const LARGURA_MENU = 246;

export type ItemMenu = {
  label: string;
  href: string;
  icon?: ReactNode;
  /** Rota começa com este prefixo para ficar marcada. */
  match?: string;
  /** Ainda não construído: aparece desabilitado, sem link. */
  pendente?: boolean;
};

export type GrupoMenu = { grupo: string; itens: ItemMenu[] };

export const MENU: GrupoMenu[] = [
  {
    grupo: "Hoje",
    itens: [
      { label: "Início", href: "/admin", match: "/admin", icon: <HomeIcon fontSize="small" /> },
      { label: "Visão do site", href: "/admin/visao", icon: <InsightsIcon fontSize="small" /> },
      { label: "Pendências e agentes", href: "/admin/painel", icon: <AgentIcon fontSize="small" /> },
    ],
  },
  {
    grupo: "Marketing",
    itens: [
      { label: "Leads e prospecção", href: "/admin/prospect", icon: <GroupsIcon fontSize="small" /> },
      { label: "Conteúdo", href: "/admin/gerador", icon: <TerminalIcon fontSize="small" /> },
      { label: "Propaganda", href: "/admin/propaganda", icon: <CampaignIcon fontSize="small" /> },
    ],
  },
  {
    grupo: "Vendas",
    itens: [
      { label: "Catálogo e preços", href: "/admin/servicos", icon: <InventoryIcon fontSize="small" /> },
      { label: "Mercado Livre", href: "/admin/ml", icon: <StoreIcon fontSize="small" /> },
      { label: "Orçamentos", href: "/admin/orcamentos", icon: <ReceiptIcon fontSize="small" />, pendente: true },
    ],
  },
  {
    grupo: "Automação",
    itens: [
      { label: "Agentes e execuções", href: "/admin/agentes", icon: <ScheduleIcon fontSize="small" /> },
      { label: "Quadros kanban", href: "/admin/kanban", icon: <KanbanIcon fontSize="small" />, pendente: true },
      { label: "WhatsApp", href: "/admin/whatsapp", icon: <ChatIcon fontSize="small" />, pendente: true },
    ],
  },
  {
    grupo: "Sistema",
    itens: [
      { label: "Dashboard", href: "/admin/dashboard", icon: <InsightsIcon fontSize="small" /> },
      { label: "Integrações", href: "/admin/integracoes", icon: <ExtensionIcon fontSize="small" />, pendente: true },
    ],
  },
];

function estaAtivo(item: ItemMenu, pathname: string): boolean {
  if (item.href === "/admin") return pathname === "/admin";
  const base = item.match || item.href;
  return pathname === base || pathname.startsWith(`${base}/`);
}

export default function AdminShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const theme = useTheme();
  const fixo = useMediaQuery(theme.breakpoints.up("md"));
  const [aberto, setAberto] = useState(false);

  // Fecha o menu móvel ao trocar de página.
  useEffect(() => {
    setAberto(false);
  }, [router.pathname]);

  // Sessão conferida de tempos em tempos e ao voltar para a aba: cookie expirado
  // (5 dias) não pode virar tela de erro no meio do trabalho — volta para o login
  // guardando a página atual para retomar depois de entrar.
  useEffect(() => {
    let vivo = true;
    const conferir = async () => {
      try {
        const r = await fetch("/api/admin/session", {
          credentials: "same-origin",
          cache: "no-store",
        });
        if (vivo && r.status === 401) {
          router.replace(`/admin/login?next=${encodeURIComponent(router.asPath)}`);
        }
      } catch {
        // rede instável não desloga ninguém
      }
    };
    const timer = window.setInterval(conferir, 60_000);
    window.addEventListener("focus", conferir);
    conferir();
    return () => {
      vivo = false;
      window.clearInterval(timer);
      window.removeEventListener("focus", conferir);
    };
  }, [router]);

  async function sair() {
    await fetch("/api/admin/session", { method: "DELETE", credentials: "same-origin" }).catch(() => undefined);
    router.replace("/admin/login");
  }

  const menu = (
    <Box sx={{ width: LARGURA_MENU, height: "100%", display: "flex", flexDirection: "column" }}>
      <Box sx={{ px: 2, py: 1.5, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Box>
          <Typography sx={{ fontWeight: 800, fontSize: 14, letterSpacing: "-0.01em" }}>Linikers</Typography>
          <Typography sx={{ fontSize: 11, color: "text.secondary" }}>centro de controle</Typography>
        </Box>
        {!fixo && (
          <IconButton size="small" onClick={() => setAberto(false)} aria-label="Fechar menu">
            <CloseIcon fontSize="small" />
          </IconButton>
        )}
      </Box>
      <Divider />
      <Box sx={{ flex: 1, overflowY: "auto", py: 1 }}>
        {MENU.map((g) => (
          <Box key={g.grupo} sx={{ mb: 1 }}>
            <Typography
              component="p"
              sx={{
                px: 2,
                py: 0.75,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "text.secondary",
              }}
            >
              {g.grupo}
            </Typography>
            <List dense disablePadding>
              {g.itens.map((item) => {
                const ativo = estaAtivo(item, router.pathname);
                const botao = (
                  <ListItemButton
                    key={item.href}
                    component={item.pendente ? "div" : Link}
                    {...(item.pendente ? {} : { href: item.href })}
                    selected={ativo}
                    disabled={item.pendente}
                    sx={{
                      mx: 1,
                      borderRadius: 1.5,
                      py: 0.6,
                      "&.Mui-selected": {
                        bgcolor: "action.selected",
                        borderLeft: "2px solid",
                        borderColor: "primary.main",
                      },
                    }}
                  >
                    <Box sx={{ mr: 1, display: "flex", color: ativo ? "primary.main" : "text.secondary" }}>
                      {item.icon}
                    </Box>
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{ fontSize: 13, fontWeight: ativo ? 700 : 500 }}
                    />
                    {item.pendente && (
                      <Typography sx={{ fontSize: 9, color: "text.secondary", textTransform: "uppercase" }}>
                        em breve
                      </Typography>
                    )}
                  </ListItemButton>
                );
                return item.pendente ? (
                  <Tooltip key={item.href} title="Ainda não existe — entra na próxima entrega" placement="right">
                    {botao}
                  </Tooltip>
                ) : (
                  botao
                );
              })}
            </List>
          </Box>
        ))}
      </Box>
      <Divider />
      <List dense disablePadding sx={{ py: 1 }}>
        <ListItemButton onClick={sair} sx={{ mx: 1, borderRadius: 1.5 }}>
          <Box sx={{ mr: 1, display: "flex", color: "text.secondary" }}>
            <LogoutIcon fontSize="small" />
          </Box>
          <ListItemText primary="Sair" primaryTypographyProps={{ fontSize: 13 }} />
        </ListItemButton>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      {fixo ? (
        <Box
          component="nav"
          sx={{
            width: LARGURA_MENU,
            flexShrink: 0,
            borderRight: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
            position: "sticky",
            top: 0,
            height: "100vh",
          }}
        >
          {menu}
        </Box>
      ) : (
        <>
          <AppBar position="fixed" color="default" elevation={0} sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Toolbar variant="dense">
              <IconButton edge="start" onClick={() => setAberto(true)} aria-label="Abrir menu">
                <MenuIcon />
              </IconButton>
              <Typography sx={{ ml: 1, fontSize: 13, fontWeight: 700 }}>Centro de controle</Typography>
            </Toolbar>
          </AppBar>
          <Drawer open={aberto} onClose={() => setAberto(false)}>
            {menu}
          </Drawer>
        </>
      )}

      <Box
        component="main"
        sx={{
          flex: 1,
          minWidth: 0,
          pt: { xs: 7, md: 0 },
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
