import React, { Suspense } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { isAuthenticated } from "../../utils/auth";
import WorkspaceShell from "./WorkspaceShell";
import { RouteLoader } from "./UiFeedback";

export default function ProtectedRoute({ children }) {
  const location = useLocation();

  if (!isAuthenticated()) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return (
    <WorkspaceShell>
      <Suspense fallback={<RouteLoader />}>{children}</Suspense>
    </WorkspaceShell>
  );
}
