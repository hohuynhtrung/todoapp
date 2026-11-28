import { useState } from "react";
import type { FormEvent } from "react";
import AuthLayout from "@/layouts/AuthLayout";

export const fieldBox =
  "block rounded-md border border-[#202020]/15 bg-white px-3 pb-2 pt-2 focus-within:border-[#202020]/50";

export function EyeButton({
  visible,
  onToggle,
}: {
  visible: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={visible ? "Hide password" : "Show password"}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#202020]/40 hover:text-[#202020]/70 cursor-pointer"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
        {!visible && <path d="M3 21L21 3" />}
      </svg>
    </button>
  );
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: gọi API đăng nhập
    console.log({ email, password });
  };

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold text-[#202020]">Welcome back!</h1>

      <form onSubmit={handleSubmit} className="mt-10 space-y-3.5">
        <label className={fieldBox}>
          <span className="block text-xs font-medium text-[#202020]">
            Email
          </span>
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email..."
            className="mt-1 w-full bg-transparent text-[15px] text-[#202020] placeholder:text-[#202020]/40 outline-none"
          />
        </label>

        <label className={`${fieldBox} relative`}>
          <span className="block text-xs font-medium text-[#202020]">
            Password
          </span>
          <input
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password..."
            className="mt-1 w-full bg-transparent pr-8 text-[15px] text-[#202020] placeholder:text-[#202020]/40 outline-none"
          />
          <EyeButton
            visible={showPassword}
            onToggle={() => setShowPassword((v) => !v)}
          />
        </label>

        <button
          type="submit"
          className="mt-1 w-full rounded-md bg-[#d1372a] py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#b82e22]"
        >
          Log in
        </button>
      </form>

      <a
        href="/forgot-password"
        className="mt-5 inline-block text-xs text-[#d1372a] underline"
      >
        Forgot your password?
      </a>

      <p className="mt-5 text-xs leading-5 text-[#202020]">
        By continuing with Google, Apple, or Email, you agree to Todoist’s{" "}
        <a href="#" className="text-[#d1372a] underline">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="#" className="text-[#d1372a] underline">
          Privacy Policy
        </a>
        .
      </p>

      <div className="mt-6 border-t border-[#202020]/10 pt-6 text-center text-xs text-[#202020]">
        Don't have an account?{" "}
        <a href="/auth/signup" className="text-[#d1372a] underline">
          Sign up
        </a>
      </div>
    </AuthLayout>
  );
}
