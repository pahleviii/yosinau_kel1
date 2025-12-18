import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LoadingState } from "./ErrorStates";

function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  // Show loading saat cek authentication
  if (isLoading) {
    return <LoadingState message="Memeriksa autentikasi..." />;
  }

  // Redirect ke login jika belum login
  if (!isAuthenticated()) {
    // Save location user ingin akses, redirect ke sana setelah login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // User sudah login, tampilkan halaman
  return children;
}

export default ProtectedRoute;
