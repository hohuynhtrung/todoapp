import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import AuthLayout from "@/components/auth/AuthLayout";
import FormField from "@/components/auth/FormField";
import FormAlert from "@/components/auth/FormAlert";
import { primaryButton } from "@/components/auth/styles";
import { authApi } from "@/api/auth.api";
import { ApiError, getErrorMessage, getFieldErrors } from "@/api/errors";
import { useAuth } from "@/hooks/useAuth";

export default function ResetPasswordPage() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [tokenInvalid, setTokenInvalid] = useState(false);

  // Mở thẳng trang này mà không có token trong đường dẫn
  if (!token) {
    return (
      <AuthLayout>
        <h1 className="text-3xl font-bold text-[#202020]">Link is invalid</h1>
        <p className="mt-6 text-[15px] leading-6 text-[#202020]/70">
          This password reset link is missing or incorrect. Request a new one
          and try again.
        </p>
        <Link to="/auth/forgot-password" className={`${primaryButton} mt-8`}>
          Request a new link
        </Link>
      </AuthLayout>
    );
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setFieldErrors({});
    setTokenInvalid(false);

    if (password.length < 8) {
      setFieldErrors({ password: "Password must be at least 8 characters" });
      return;
    }
    if (password !== confirm) {
      setFieldErrors({ confirm: "Passwords do not match" });
      return;
    }

    setLoading(true);
    try {
      await authApi.resetPassword(token, password);
    } catch (err) {
      const fe = getFieldErrors(err);
      setFieldErrors(fe);
      setTokenInvalid(err instanceof ApiError && err.code === "INVALID_TOKEN");
      if (Object.keys(fe).length === 0) setError(getErrorMessage(err));
      setLoading(false);
      return;
    }

    // API đã thu hồi mọi phiên cũ → dọn luôn trạng thái đăng nhập còn sót trên trình duyệt này
    try {
      await logout();
    } catch {
      // bỏ qua: trạng thái cục bộ vẫn được xóa
    }
    navigate("/auth/login", {
      replace: true,
      state: {
        notice:
          "Your password has been reset. Please log in with your new password.",
      },
    });
  };

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold text-[#202020]">Reset your password</h1>
      <p className="mt-4 text-[15px] leading-6 text-[#202020]/70">
        Choose a new password for your account (at least 8 characters).
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-3.5">
        <FormField
          label="New password"
          type="password"
          required
          autoComplete="new-password"
          placeholder="Enter a new password..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
        />
        <FormField
          label="Re-enter new password"
          type="password"
          required
          autoComplete="new-password"
          placeholder="Re-enter your new password..."
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={fieldErrors.confirm}
        />

        {error && <FormAlert>{error}</FormAlert>}

        <button
          type="submit"
          disabled={loading}
          className={`${primaryButton} mt-1`}
        >
          {loading ? "Resetting..." : "Reset password"}
        </button>
      </form>

      {tokenInvalid && (
        <p className="mt-4 text-sm text-[#202020]/70">
          <Link to="/auth/forgot-password" className="text-[#d1372a] underline">
            Request a new reset link
          </Link>
        </p>
      )}

      <div className="mt-6 border-t border-[#202020]/10 pt-6 text-center text-xs text-[#202020]">
        <Link to="/auth/login" className="text-[#d1372a] underline">
          Back to log in
        </Link>
      </div>
    </AuthLayout>
  );
}
