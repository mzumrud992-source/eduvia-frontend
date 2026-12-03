import type { ReactElement } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { RootState } from "../store/store";

function ProtectedRoute({ children }: { children: ReactElement }) {
  const user = useSelector((s: RootState) => s.auth.user);
  return user ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoute;