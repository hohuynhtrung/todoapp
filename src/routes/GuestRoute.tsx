import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

// Dành cho trang login/signup: đã đăng nhập rồi thì chuyển thẳng vào /app
export default function GuestRoute() {
  const { status } = useAuth();

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-[#202020]/60">
        Loading...
      </div>
    );
  }
  if (status === "authenticated") return <Navigate to="/app/inbox" replace />;
  return <Outlet />;
}
