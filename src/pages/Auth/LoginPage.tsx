import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "@/components/auth/AuthLayout";
import FormField from "@/components/auth/FormField";
import FormAlert from "@/components/auth/FormAlert";
import { primaryButton } from "@/components/auth/styles";
import { useAuth } from "@/hooks/useAuth";
import { authApi } from "@/api/auth.api";
import { ApiError, getErrorMessage, getFieldErrors } from "@/api/errors";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const notice = (location.state as { notice?: string } | null)?.notice;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [needsVerify, setNeedsVerify] = useState(false);
  const [resendMsg, setResendMsg] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setFieldErrors({});
    setNeedsVerify(false);
    setResendMsg("");

    try {
      await login({ email: email.trim(), password });
      navigate("/app/inbox", { replace: true });
    } catch (err) {
      const fe = getFieldErrors(err);
      setFieldErrors(fe);
      setNeedsVerify(
        err instanceof ApiError && err.code === "EMAIL_NOT_VERIFIED",
      );
      if (Object.keys(fe).length === 0) setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      await authApi.resendVerification(email.trim());
      setResendMsg("Verification email sent. Please check your inbox.");
    } catch (err) {
      setResendMsg(getErrorMessage(err));
    }
  };

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold text-[#202020]">Welcome back!</h1>

      <form onSubmit={handleSubmit} className="mt-10 space-y-3.5">
        {notice && <FormAlert variant="success">{notice}</FormAlert>}
        <FormField
          label="Email"
          type="email"
          required
          autoComplete="email"
          placeholder="Enter your email..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldErrors.email}
        />
        <FormField
          label="Password"
          type="password"
          required
          autoComplete="current-password"
          placeholder="Enter your password..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
        />

        {error && <FormAlert>{error}</FormAlert>}

        {needsVerify && (
          <div className="text-sm text-[#202020]/70">
            Didn't get the email?{" "}
            <button
              type="button"
              onClick={handleResend}
              className="text-[#d1372a] underline"
            >
              Resend verification email
            </button>
            {resendMsg && <p className="mt-1">{resendMsg}</p>}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className={`${primaryButton} mt-1`}
        >
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>

      <Link
        to="/auth/forgot-password"
        state={{ email }}
        className="mt-5 inline-block text-xs text-[#d1372a] underline"
      >
        Forgot your password?
      </Link>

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
        Don’t have an account?{" "}
        <Link to="/auth/signup" className="text-[#d1372a] underline">
          Sign up
        </Link>
      </div>
    </AuthLayout>
  );
}
