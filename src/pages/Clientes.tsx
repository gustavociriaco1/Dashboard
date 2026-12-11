import { useEffect, useState, type FormEvent } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  CircularProgress,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  Alert,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { buscarClientes, criarCliente, type Cliente } from "../services/api";

const COR_STATUS: Record<Cliente["status"], { bg: string; color: string }> = {
  Novo: { bg: "rgba(79, 117, 255, 0.12)", color: "#3b61eb" },
  Recorrente: { bg: "rgba(16, 185, 129, 0.12)", color: "#059669" },
  Inativo: { bg: "rgba(239, 68, 68, 0.12)", color: "#dc2626" },
};

export function Clientes() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [busca, setBusca] = useState("");
  const [carregando, setCarregando] = useState(true);

  // Estados do Modal de Novo Cliente
  const [modalAberto, setModalAberto] = useState(false);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Cliente["status"]>("Novo");
  const [pedidos, setPedidos] = useState("1");
  const [totalGasto, setTotalGasto] = useState("R$ 350,00");
  const [salvando, setSalvando] = useState(false);
  const [erroModal, setErroModal] = useState("");

  useEffect(() => {
    buscarClientes()
      .then(setClientes)
      .finally(() => setCarregando(false));
  }, []);

  async function handleSalvar(e: FormEvent) {
    e.preventDefault();
    setErroModal("");
    setSalvando(true);

    try {
      const novo = await criarCliente({
        nome,
        email,
        status,
        pedidos: Number(pedidos) || 0,
        total_gasto: totalGasto,
      });
      setClientes((prev) => [novo, ...prev]);
      setModalAberto(false);
      setNome("");
      setEmail("");
      setStatus("Novo");
      setPedidos("1");
      setTotalGasto("R$ 350,00");
    } catch (err) {
      setErroModal(err instanceof Error ? err.message : "Erro ao salvar");
    } finally {
      setSalvando(false);
    }
  }

  const filtrados = clientes.filter(
    (c) =>
      c.nome.toLowerCase().includes(busca.toLowerCase()) ||
      c.email.toLowerCase().includes(busca.toLowerCase()),
  );

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: "#0f172a" }}>
            Clientes
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Base de clientes persistida em SQLite via API protegida por JWT.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setModalAberto(true)}
          sx={{
            bgcolor: "#4f75ff",
            textTransform: "none",
            fontWeight: 600,
            borderRadius: 2,
            px: 2.5,
            "&:hover": { bgcolor: "#3b61eb" },
          }}
        >
          Novo Cliente
        </Button>
      </Box>

      <Card elevation={0} sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}>
        <CardContent>
          <TextField
            size="small"
            placeholder="Buscar por nome ou e-mail..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            sx={{ mb: 2.5, width: { xs: "100%", sm: 320 } }}
          />

          {carregando ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
              <CircularProgress />
            </Box>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>Nome</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>E-mail</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 600 }} align="right">
                      Pedidos
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }} align="right">
                      Total Gasto
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filtrados.map((cliente) => (
                    <TableRow key={cliente.id} hover>
                      <TableCell sx={{ fontWeight: 500 }}>
                        {cliente.nome}
                      </TableCell>
                      <TableCell color="text.secondary">
                        {cliente.email}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={cliente.status}
                          size="small"
                          sx={{
                            fontWeight: 600,
                            bgcolor: COR_STATUS[cliente.status].bg,
                            color: COR_STATUS[cliente.status].color,
                          }}
                        />
                      </TableCell>
                      <TableCell align="right">{cliente.pedidos}</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600 }}>
                        {cliente.total_gasto}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      {/* Modal de Cadastro */}
      <Dialog
        open={modalAberto}
        onClose={() => setModalAberto(false)}
        fullWidth
        maxWidth="xs"
      >
        <Box component="form" onSubmit={handleSalvar}>
          <DialogTitle sx={{ fontWeight: 700 }}>Novo Cliente</DialogTitle>
          <DialogContent
            sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}
          >
            {erroModal && <Alert severity="error">{erroModal}</Alert>}

            <TextField
              label="Nome completo"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              fullWidth
              required
              sx={{ mt: 1 }}
            />
            <TextField
              label="E-mail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
              required
            />
            <TextField
              select
              label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value as Cliente["status"])}
              fullWidth
            >
              <MenuItem value="Novo">Novo</MenuItem>
              <MenuItem value="Recorrente">Recorrente</MenuItem>
              <MenuItem value="Inativo">Inativo</MenuItem>
            </TextField>
            <Box sx={{ display: "flex", gap: 2 }}>
              <TextField
                label="Pedidos"
                type="number"
                value={pedidos}
                onChange={(e) => setPedidos(e.target.value)}
                fullWidth
              />
              <TextField
                label="Total Gasto"
                value={totalGasto}
                onChange={(e) => setTotalGasto(e.target.value)}
                fullWidth
              />
            </Box>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button
              onClick={() => setModalAberto(false)}
              sx={{ textTransform: "none" }}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={salvando}
              sx={{
                bgcolor: "#4f75ff",
                textTransform: "none",
                fontWeight: 600,
              }}
            >
              {salvando ? "Salvando..." : "Salvar Cliente"}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
