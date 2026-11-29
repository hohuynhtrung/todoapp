import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export default function ProtectedRoute() {
  const { status } = useAuth();

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-[#202020]/60">
        Loading...
      </div>
    );
  }
  if (status === "unauthenticated")
    return <Navigate to="/auth/login" replace />;
  return <Outlet />;
}
