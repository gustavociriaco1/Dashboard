import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
  Divider,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import { useLocation, useNavigate } from "react-router-dom";
import { encerrarSessao } from "../services/api";
import InsightsIcon from "@mui/icons-material/Insights";

export const LARGURA_SIDEBAR = 240;

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const itensMenu = [
    { texto: "Dashboard", icone: <DashboardIcon />, rota: "/dashboard" },
    { texto: "Clientes", icone: <PeopleIcon />, rota: "/clientes" },
    { texto: "Configurações", icone: <SettingsIcon />, rota: "/configuracoes" },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: LARGURA_SIDEBAR,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: LARGURA_SIDEBAR,
          boxSizing: "border-box",
          bgcolor: "#0f172a",
          color: "#f8fafc",
          borderRight: "none",
        },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 2,
            bgcolor: "#4f75ff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <InsightsIcon sx={{ color: "#ffffff", fontSize: 22 }} />
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: 0.5 }}>
          Gestão<span style={{ color: "#4f75ff" }}>Pro</span>
        </Typography>
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

      <List sx={{ px: 1.5, py: 2, flex: 1 }}>
        {itensMenu.map((item) => {
          const ativo = location.pathname === item.rota;
          return (
            <ListItemButton
              key={item.texto}
              selected={ativo}
              onClick={() => navigate(item.rota)}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                "&.Mui-selected": {
                  bgcolor: "rgba(79, 117, 255, 0.2)",
                  color: "#fff",
                  "&:hover": { bgcolor: "rgba(79, 117, 255, 0.28)" },
                },
                "&:hover": { bgcolor: "rgba(255, 255, 255, 0.06)" },
              }}
            >
              <ListItemIcon
                sx={{ color: ativo ? "#4f75ff" : "#94a3b8", minWidth: 40 }}
              >
                {item.icone}
              </ListItemIcon>
              <ListItemText primary={item.texto} />
            </ListItemButton>
          );
        })}
      </List>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

      <List sx={{ px: 1.5, py: 1.5 }}>
        <ListItemButton
          onClick={() => {
            encerrarSessao();
            navigate("/login");
          }}
          sx={{
            borderRadius: 2,
            color: "#f87171",
            "&:hover": { bgcolor: "rgba(239, 68, 68, 0.12)" },
          }}
        >
          <ListItemIcon sx={{ color: "#f87171", minWidth: 40 }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Sair" />
        </ListItemButton>
      </List>
    </Drawer>
  );
}
