import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  Typography,
  InputAdornment,
  IconButton,
  Alert,
  CircularProgress,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import InsightsIcon from "@mui/icons-material/Insights";
import { fazerLogin, fazerCadastro } from "../services/api";

export function Login() {
  const navigate = useNavigate();
  const [modoCadastro, setModoCadastro] = useState(false);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("admin@gestaopro.com");
  const [senha, setSenha] = useState("123456");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  function alternarModo() {
    setErro("");
    setModoCadastro((prev) => {
      const proximo = !prev;
      if (proximo) {
        setNome("");
        setEmail("");
        setSenha("");
      } else {
        setEmail("admin@gestaopro.com");
        setSenha("123456");
      }
      return proximo;
    });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      if (modoCadastro) {
        await fazerCadastro(nome, email, senha);
      } else {
        await fazerLogin(email, senha);
      }
      navigate("/dashboard");
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Falha na autenticação");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", width: "100%" }}>
      {/* Lado Esquerdo */}
      <Box
        sx={{
          flex: 1,
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "space-between",
          p: 6,
          background: "linear-gradient(135deg, #0b1120 0%, #1e293b 100%)",
          color: "#f8fafc",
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

        <Box sx={{ maxWidth: 460 }}>
          <Typography
            variant="h3"
            sx={{ fontWeight: 700, mb: 2, lineHeight: 1.2 }}
          >
            Decisões rápidas com dados em tempo real.
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#94a3b8", lineHeight: 1.6 }}
          >
            Acompanhe faturamento, pedidos e retenção de clientes em um painel
            centralizado e protegido por autenticação JWT.
          </Typography>
        </Box>

        <Typography variant="caption" sx={{ color: "#64748b" }}>
          © 2026 GestãoPro Analytics
        </Typography>
      </Box>

      {/* Lado Direito */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "#ffffff",
          p: 4,
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 380 }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, color: "#0f172a", mb: 0.5 }}
          >
            {modoCadastro ? "Criar nova conta" : "Bem-vindo de volta"}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {modoCadastro
              ? "Preencha os dados abaixo para começar a usar o painel."
              : "Insira suas credenciais para acessar o painel administrativo."}
          </Typography>

          {erro && (
            <Alert severity="error" sx={{ mb: 2.5 }}>
              {erro}
            </Alert>
          )}

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
          >
            {modoCadastro && (
              <TextField
                label="Nome completo"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                fullWidth
                required
              />
            )}

            <TextField
              label="E-mail corporativo"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
              required
            />

            <TextField
              label="Senha"
              type={mostrarSenha ? "text" : "password"}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              helperText={modoCadastro ? "Mínimo de 6 caracteres" : undefined}
              fullWidth
              required
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setMostrarSenha((prev) => !prev)}
                        edge="end"
                      >
                        {mostrarSenha ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={carregando}
              sx={{
                mt: 1,
                py: 1.4,
                borderRadius: 2,
                bgcolor: "#4f75ff",
                fontWeight: 600,
                textTransform: "none",
                fontSize: "1rem",
                boxShadow: "0 8px 20px rgba(79, 117, 255, 0.25)",
                "&:hover": { bgcolor: "#3b61eb" },
              }}
            >
              {carregando ? (
                <CircularProgress size={24} color="inherit" />
              ) : modoCadastro ? (
                "Criar Conta"
              ) : (
                "Entrar no Dashboard"
              )}
            </Button>
          </Box>

          <Box sx={{ mt: 3, textAlign: "center" }}>
            <Typography variant="body2" color="text.secondary">
              {modoCadastro ? "Já possui uma conta?" : "Ainda não tem conta?"}{" "}
              <Button
                onClick={alternarModo}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  color: "#4f75ff",
                  p: 0,
                  minWidth: "auto",
                  verticalAlign: "baseline",
                }}
              >
                {modoCadastro ? "Fazer login" : "Criar conta"}
              </Button>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
