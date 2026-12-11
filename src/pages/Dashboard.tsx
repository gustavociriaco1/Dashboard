import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  ToggleButton,
  ToggleButtonGroup,
  Avatar,
  CircularProgress,
} from "@mui/material";
import { BarChart, PieChart, LineChart } from "@mui/x-charts";
import { KpiCard } from "../components/KpiCard";
import type { DadosPeriodo, Periodo } from "../data/dadosDashboard";
import { buscarMetricas, obterUsuario } from "../services/api";

export function Dashboard() {
  const [periodo, setPeriodo] = useState<Periodo>("30d");
  const [dados, setDados] = useState<DadosPeriodo | null>(null);
  const [carregando, setCarregando] = useState(true);

  const usuario = obterUsuario();

  useEffect(() => {
    let ativo = true;
    setCarregando(true);

    buscarMetricas(periodo)
      .then((res) => {
        if (ativo) setDados(res.dados);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, [periodo]);

  function handlePeriodo(_: unknown, novoPeriodo: Periodo | null) {
    if (novoPeriodo) setPeriodo(novoPeriodo);
  }

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2.5, md: 4 } }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            mb: 3.5,
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, color: "#0f172a" }}>
              Visão Geral
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Olá, {usuario?.nome ?? "Administrador"}. Acompanhe os indicadores
              em tempo real.
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <ToggleButtonGroup
              value={periodo}
              exclusive
              onChange={handlePeriodo}
              size="small"
              sx={{ bgcolor: "#ffffff" }}
            >
              <ToggleButton value="7d" sx={{ textTransform: "none", px: 2 }}>
                7 dias
              </ToggleButton>
              <ToggleButton value="30d" sx={{ textTransform: "none", px: 2 }}>
                30 dias
              </ToggleButton>
              <ToggleButton value="6m" sx={{ textTransform: "none", px: 2 }}>
                6 meses
              </ToggleButton>
            </ToggleButtonGroup>

            <Avatar
              sx={{
                bgcolor: "#4f75ff",
                width: 36,
                height: 36,
                fontSize: "0.9rem",
                fontWeight: 600,
              }}
            >
              {usuario?.nome?.slice(0, 2).toUpperCase() ?? "GC"}
            </Avatar>
          </Box>
        </Box>

        {carregando || !dados ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
                gap: 2.5,
                mb: 3,
              }}
            >
              {dados.kpis.map((kpi) => (
                <KpiCard key={kpi.id} kpi={kpi} />
              ))}
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", lg: "2fr 1fr" },
                gap: 2.5,
                mb: 3,
              }}
            >
              <Card
                elevation={0}
                sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}
              >
                <CardContent>
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 600, mb: 1 }}
                  >
                    Receita no Período
                  </Typography>
                  <BarChart
                    xAxis={[{ scaleType: "band", data: dados.receita.labels }]}
                    yAxis={[
                      {
                        valueFormatter: (value: number) =>
                          value >= 1000
                            ? `R$ ${(value / 1000).toFixed(0)}k`
                            : `R$ ${value}`,
                      },
                    ]}
                    series={[
                      {
                        data: dados.receita.valores,
                        label: "Receita",
                        color: "#4f75ff",
                      },
                    ]}
                    margin={{ left: 75, right: 20, top: 20, bottom: 30 }}
                    height={280}
                  />
                </CardContent>
              </Card>

              <Card
                elevation={0}
                sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}
              >
                <CardContent>
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 600, mb: 1 }}
                  >
                    Distribuição de Clientes
                  </Typography>
                  <PieChart
                    series={[
                      {
                        data: dados.clientes,
                        innerRadius: 50,
                        paddingAngle: 2,
                      },
                    ]}
                    height={280}
                  />
                </CardContent>
              </Card>
            </Box>

            <Card
              elevation={0}
              sx={{ border: "1px solid #e2e8f0", borderRadius: 3 }}
            >
              <CardContent>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                  Evolução de Pedidos
                </Typography>
                <LineChart
                  xAxis={[{ scaleType: "point", data: dados.pedidos.labels }]}
                  series={[
                    {
                      data: dados.pedidos.valores,
                      label: "Pedidos",
                      color: "#10b981",
                    },
                  ]}
                  height={260}
                />
              </CardContent>
            </Card>
          </>
        )}
      </Box>
    </Box>
  );
}
