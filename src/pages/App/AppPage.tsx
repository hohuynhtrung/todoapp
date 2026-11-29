import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export default function AppPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/auth/login", { replace: true });
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Hello, {user?.name} 👋</h1>
      <p className="mt-2 text-[#202020]/70">{user?.email}</p>
      <button
        onClick={handleLogout}
        className="mt-6 rounded-md bg-[#d1372a] px-4 py-2 text-white"
      >
        Log out
      </button>
    </div>
  );
}
