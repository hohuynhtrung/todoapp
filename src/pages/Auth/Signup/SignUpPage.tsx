import { useState } from "react";
import type { FormEvent } from "react";
import AuthLayout from "@/layouts/AuthLayout";
import { EyeButton, fieldBox } from "@/pages/Auth/Login/LoginPage";

const inputClass =
  "mt-1 w-full bg-transparent text-[15px] text-[#202020] placeholder:text-[#202020]/40 outline-none";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    // TODO: gọi API đăng ký
    console.log({ name, email, password });
  };

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold text-[#202020]">Sign up</h1>

      <form onSubmit={handleSubmit} className="mt-10 space-y-3.5">
        <label className={fieldBox}>
          <span className="block text-xs font-medium text-[#202020]">Name</span>
          <input
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name..."
            className={inputClass}
          />
        </label>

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
            className={inputClass}
          />
        </label>

        <label className={`${fieldBox} relative`}>
          <span className="block text-xs font-medium text-[#202020]">
            Password
          </span>
          <input
            type={showPassword ? "text" : "password"}
            required
            minLength={8}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password..."
            className={`${inputClass} pr-8`}
          />
          <EyeButton
            visible={showPassword}
            onToggle={() => setShowPassword((v) => !v)}
          />
        </label>

        <label
          className={`${fieldBox} relative ${error ? "border-[#d1372a]!" : ""}`}
        >
          <span className="block text-xs font-medium text-[#202020]">
            Re-enter password
          </span>
          <input
            type={showConfirm ? "text" : "password"}
            required
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Re-enter your password..."
            className={`${inputClass} pr-8`}
          />
          <EyeButton
            visible={showConfirm}
            onToggle={() => setShowConfirm((v) => !v)}
          />
        </label>

        {error && <p className="text-xs text-[#d1372a]">{error}</p>}

        <button
          type="submit"
          className="mt-1 w-full rounded-md bg-[#d1372a] py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#b82e22]"
        >
          Sign up
        </button>
      </form>

      <p className="mt-5 text-xs leading-5 text-[#202020]">
        By continuing with Email, you agree to Todoist’s{" "}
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
        Already have an account?{" "}
        <a href="/auth/login" className="text-[#d1372a] underline">
          Log in
        </a>
      </div>
    </AuthLayout>
  );
}
