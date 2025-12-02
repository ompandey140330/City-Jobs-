// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

export default function ProtectedRoute({ redirectTo = "/login" }) {
  const { isAuthenticated, loading, initialized } = useAuth();

  // While we are initializing/hydrating, show nothing (or loader)
  if (!initialized || loading) return <div style={{ padding: 24 }}>Loading...</div>;

  return isAuthenticated ? <Outlet /> : <Navigate to={redirectTo} replace />;
}
