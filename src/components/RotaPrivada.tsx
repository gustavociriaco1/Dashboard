import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { obterToken } from "../services/api";

interface RotaPrivadaProps {
  children: ReactNode;
}

export function RotaPrivada({ children }: RotaPrivadaProps) {
  const token = obterToken();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
