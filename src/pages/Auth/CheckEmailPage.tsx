import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import AuthLayout from "@/components/auth/AuthLayout";
import FormAlert from "@/components/auth/FormAlert";
import { authApi } from "@/api/auth.api";
import { getErrorMessage } from "@/api/errors";

export default function CheckEmailPage() {
  const location = useLocation();
  const email = (location.state as { email?: string } | null)?.email;

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(
    null,
  );

  // Vào thẳng trang này mà không qua đăng ký thì quay về trang đăng ký
  if (!email) return <Navigate to="/auth/signup" replace />;

  const handleResend = async () => {
    setLoading(true);
    setResult(null);
    try {
      await authApi.resendVerification(email);
      setResult({ ok: true, text: "Verification email sent again." });
    } catch (err) {
      setResult({ ok: false, text: getErrorMessage(err) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold text-[#202020]">Check your inbox</h1>
      <p className="mt-6 text-[15px] leading-6 text-[#202020]/70">
        We sent a verification link to{" "}
        <strong className="text-[#202020]">{email}</strong>. Click the link in
        the email to activate your account. The link expires in 24 hours.
      </p>

      <div className="mt-6 space-y-3">
        {result && (
          <FormAlert variant={result.ok ? "success" : "error"}>
            {result.text}
          </FormAlert>
        )}
        <p className="text-sm text-[#202020]/70">
          Didn't get the email? Check your spam folder or{" "}
          <button
            type="button"
            onClick={handleResend}
            disabled={loading}
            className="text-[#d1372a] underline disabled:opacity-60"
          >
            {loading ? "sending..." : "resend it"}
          </button>
          .
        </p>
      </div>

      <div className="mt-6 border-t border-[#202020]/10 pt-6 text-center text-xs text-[#202020]">
        Already verified?{" "}
        <Link to="/auth/login" className="text-[#d1372a] underline">
          Log in
        </Link>
      </div>
    </AuthLayout>
  );
}
