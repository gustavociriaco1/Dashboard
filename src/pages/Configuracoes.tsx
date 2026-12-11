import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Chip,
  Divider,
  CircularProgress,
} from "@mui/material";
import { buscarPerfil, type UsuarioLogado } from "../services/api";

export function Configuracoes() {
  const [perfil, setPerfil] = useState<UsuarioLogado | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    buscarPerfil()
      .then(setPerfil)
      .finally(() => setCarregando(false));
  }, []);

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, color: "#0f172a" }}>
        Configurações da Conta
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Dados validados diretamente pelo token JWT na rota /auth/me.
      </Typography>

      <Card
        elevation={0}
        sx={{ border: "1px solid #e2e8f0", borderRadius: 3, maxWidth: 560 }}
      >
        <CardContent sx={{ p: 3 }}>
          {carregando || !perfil ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}
              >
                <Avatar
                  sx={{
                    bgcolor: "#4f75ff",
                    width: 56,
                    height: 56,
                    fontWeight: 700,
                  }}
                >
                  {perfil.nome.slice(0, 2).toUpperCase()}
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {perfil.nome}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {perfil.email}
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  py: 1,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  Perfil de acesso
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {perfil.cargo}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  py: 1,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  Autenticação
                </Typography>
                <Chip
                  label="Sessão JWT Ativa"
                  size="small"
                  sx={{
                    bgcolor: "rgba(16, 185, 129, 0.12)",
                    color: "#059669",
                    fontWeight: 600,
                  }}
                />
              </Box>
            </>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
