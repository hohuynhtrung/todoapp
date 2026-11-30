import { request } from "./client";
import type {
  LoginInput,
  LoginResult,
  RegisterInput,
  User,
} from "@/types/auth";

export const authApi = {
  register: (input: RegisterInput) =>
    request<{ user: User }>("/auth/register", { method: "POST", body: input }),

  verifyEmail: (token: string) =>
    request<{ user: User }>("/auth/verify-email", {
      method: "POST",
      body: { token },
    }),

  resendVerification: (email: string) =>
    request<null>("/auth/resend-verification", {
      method: "POST",
      body: { email },
    }),

  login: (input: LoginInput) =>
    request<LoginResult>("/auth/login", { method: "POST", body: input }),

  logout: () =>
    request<null>("/auth/logout", { method: "POST", skipRefresh: true }),

  me: () => request<{ user: User }>("/auth/me"),

  forgotPassword: (email: string) =>
    request<null>("/auth/forgot-password", { method: "POST", body: { email } }),

  resetPassword: (token: string, password: string) =>
    request<null>("/auth/reset-password", {
      method: "POST",
      body: { token, password },
    }),
};
