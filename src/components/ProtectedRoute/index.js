// ProtectedRoute.jsx
import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import Cookies from "js-cookie";

const ProtectedRoute = () => {
  const token = Cookies.get("jwt_token");

  // 1. If token is missing, redirect to Login
  if (token === undefined) {
    return <Navigate to="/login" replace />;
  }

  // 2. Render nested child routes
  return <Outlet />;
};

export default ProtectedRoute;
