import { Card, CardContent, Typography, Chip, Box } from "@mui/material";
import type { KpiItem } from "../data/dadosDashboard";

interface KpiCardProps {
  kpi: KpiItem;
}

export function KpiCard({ kpi }: KpiCardProps) {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid #e2e8f0",
        borderRadius: 3,
      }}
    >
      <CardContent>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ fontWeight: 500 }}
        >
          {kpi.titulo}
        </Typography>

        <Typography
          variant="h4"
          sx={{ fontWeight: 700, my: 1, color: "#0f172a" }}
        >
          {kpi.valor}
        </Typography>

        <Box>
          <Chip
            label={kpi.variacao}
            size="small"
            sx={{
              fontWeight: 600,
              fontSize: "0.75rem",
              bgcolor: kpi.positivo
                ? "rgba(16, 185, 129, 0.12)"
                : "rgba(239, 68, 68, 0.12)",
              color: kpi.positivo ? "#059669" : "#dc2626",
            }}
          />
        </Box>
      </CardContent>
    </Card>
  );
}
