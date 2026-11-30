import { useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import AuthLayout from "@/components/auth/AuthLayout";
import FormField from "@/components/auth/FormField";
import FormAlert from "@/components/auth/FormAlert";
import { primaryButton } from "@/components/auth/styles";
import { authApi } from "@/api/auth.api";
import { getErrorMessage, getFieldErrors } from "@/api/errors";
import { useCountdown } from "@/hooks/useCountdown";

export default function ForgotPasswordPage() {
  const location = useLocation();
  // Trang đăng nhập truyền sang email người dùng vừa gõ
  const initialEmail =
    (location.state as { email?: string } | null)?.email ?? "";

  const [email, setEmail] = useState(initialEmail);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldError, setFieldError] = useState("");
  const cooldown = useCountdown();

  const send = async (address: string) => {
    setLoading(true);
    setError("");
    setFieldError("");
    try {
      await authApi.forgotPassword(address);
      setSentTo(address);
      cooldown.start(30);
    } catch (err) {
      const fe = getFieldErrors(err);
      if (fe.email) setFieldError(fe.email);
      else setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void send(email.trim());
  };

  if (sentTo) {
    return (
      <AuthLayout>
        <h1 className="text-3xl font-bold text-[#202020]">Check your inbox</h1>
        <p className="mt-6 text-[15px] leading-6 text-[#202020]/70">
          If an account exists for{" "}
          <strong className="text-[#202020]">{sentTo}</strong>, we’ve sent a
          link to reset your password. The link expires in 1 hour.
        </p>

        <div className="mt-6 space-y-3">
          {error && <FormAlert>{error}</FormAlert>}
          <p className="text-sm text-[#202020]/70">
            Didn’t get it? Check your spam folder or{" "}
            <button
              type="button"
              onClick={() => void send(sentTo)}
              disabled={loading || cooldown.remaining > 0}
              className="text-[#d1372a] underline disabled:no-underline disabled:opacity-60"
            >
              {cooldown.remaining > 0
                ? `resend in ${cooldown.remaining}s`
                : loading
                  ? "sending..."
                  : "resend it"}
            </button>
            .
          </p>
          <button
            type="button"
            onClick={() => {
              setSentTo(null);
              setError("");
            }}
            className="text-sm text-[#202020]/70 underline"
          >
            Use a different email
          </button>
        </div>

        <div className="mt-6 border-t border-[#202020]/10 pt-6 text-center text-xs text-[#202020]">
          <Link to="/auth/login" className="text-[#d1372a] underline">
            Back to log in
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold text-[#202020]">
        Forgot your password?
      </h1>
      <p className="mt-4 text-[15px] leading-6 text-[#202020]/70">
        Enter your email and we’ll send you a link to reset your password.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-3.5">
        <FormField
          label="Email"
          type="email"
          required
          autoComplete="email"
          placeholder="Enter your email..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldError}
        />

        {error && <FormAlert>{error}</FormAlert>}

        <button
          type="submit"
          disabled={loading}
          className={`${primaryButton} mt-1`}
        >
          {loading ? "Sending..." : "Send reset link"}
        </button>
      </form>

      <div className="mt-6 border-t border-[#202020]/10 pt-6 text-center text-xs text-[#202020]">
        Remember your password?{" "}
        <Link to="/auth/login" className="text-[#d1372a] underline">
          Log in
        </Link>
      </div>
    </AuthLayout>
  );
}
