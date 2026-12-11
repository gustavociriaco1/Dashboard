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
import BarChartIcon from "@mui/icons-material/BarChart";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from "react-router-dom";

export const LARGURA_SIDEBAR = 240;

export function Sidebar() {
  const navigate = useNavigate();

  const itensMenu = [
    { texto: "Dashboard", icone: <DashboardIcon />, ativo: true },
    { texto: "Relatórios", icone: <BarChartIcon />, ativo: false },
    { texto: "Clientes", icone: <PeopleIcon />, ativo: false },
    { texto: "Configurações", icone: <SettingsIcon />, ativo: false },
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
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, letterSpacing: 0.5 }}>
          Gestão<span style={{ color: "#4f75ff" }}>Pro</span>
        </Typography>
        <Typography variant="caption" sx={{ color: "#94a3b8" }}>
          Painel Administrativo
        </Typography>
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

      <List sx={{ px: 1.5, py: 2, flex: 1 }}>
        {itensMenu.map((item) => (
          <ListItemButton
            key={item.texto}
            selected={item.ativo}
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
              sx={{ color: item.ativo ? "#4f75ff" : "#94a3b8", minWidth: 40 }}
            >
              {item.icone}
            </ListItemIcon>
            <ListItemText primary={item.texto} />
          </ListItemButton>
        ))}
      </List>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

      <List sx={{ px: 1.5, py: 1.5 }}>
        <ListItemButton
          onClick={() => navigate("/login")}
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
