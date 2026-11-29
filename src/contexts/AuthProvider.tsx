import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  AuthContext,
  type AuthContextValue,
  type AuthStatus,
} from "./auth-context";
import { authApi } from "@/api/auth.api";
import {
  refreshAccessToken,
  setAccessToken,
  setSessionExpiredHandler,
} from "@/api/client";
import type { LoginInput, User } from "@/types/auth";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  // Khi refresh thất bại giữa chừng (phiên hết hạn) → đưa về trạng thái chưa đăng nhập
  useEffect(() => {
    setSessionExpiredHandler(() => {
      setAccessToken(null);
      setUser(null);
      setStatus("unauthenticated");
    });
    return () => setSessionExpiredHandler(null);
  }, []);

  // Khôi phục phiên khi tải trang: refresh token (cookie) → access token → thông tin user
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        await refreshAccessToken();
        const { user } = await authApi.me();
        if (active) {
          setUser(user);
          setStatus("authenticated");
        }
      } catch {
        if (active) {
          setUser(null);
          setStatus("unauthenticated");
        }
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (input: LoginInput) => {
    const result = await authApi.login(input);
    setAccessToken(result.accessToken);
    setUser(result.user);
    setStatus("authenticated");
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      setAccessToken(null);
      setUser(null);
      setStatus("unauthenticated");
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, status, login, logout }),
    [user, status, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
