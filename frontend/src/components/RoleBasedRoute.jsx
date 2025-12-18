import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LoadingState } from "./ErrorStates";

function RoleBasedRoute({ children, allowedRoles }) {
  const { user, isAuthenticated, isLoading } = useAuth();

  // Show loading saat cek authentication
  if (isLoading) {
    return <LoadingState message="Memeriksa akses..." />;
  }

  // Redirect ke login jika belum login
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  // Check if user's role is allowed
  if (!allowedRoles.includes(user.role)) {
    // Redirect ke 403 (Access Denied)
    return <Navigate to="/403" replace />;
  }

  // User punya akses, tampilkan halaman
  return children;
}

export default RoleBasedRoute;
