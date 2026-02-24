import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

interface Props {
  children: React.ReactNode;
}

export default function AdminRoute({ children }: Props) {
  const { user, isAuthenticated } = useAuth();

  // Not logged in
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Logged in but NOT admin
  if (user?.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  // Is admin
  return <>{children}</>;
}