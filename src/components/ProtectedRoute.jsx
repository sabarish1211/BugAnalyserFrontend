import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * usage:
 * <ProtectedRoute roles={['admin','manager']}>
 *   <AdminDashboard />
 * </ProtectedRoute>
 */
export default function ProtectedRoute({ children, roles = [] }) {
  const { user, loading } = useAuth();

  // while validating, show a loader to avoid flicker
  if (loading) return <div className="p-8 text-center">Loading...</div>;

  if (!user) {
    // not logged in
    return <Navigate to="/login" replace />;
  }

  // role check (if roles provided)
  if (roles && roles.length > 0) {
    if (!user.role) {
      // no role info - treat as unauthorized
      return <Navigate to="/unauthorized" replace />;
    }
    const allowed = roles.map((r) => r.toLowerCase());
    if (!allowed.includes(user.role.toLowerCase())) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  // OK
  return children;
}
