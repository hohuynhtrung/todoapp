import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "@/components/auth/AuthLayout";
import FormField from "@/components/auth/FormField";
import FormAlert from "@/components/auth/FormAlert";
import { primaryButton } from "@/components/auth/styles";
import { authApi } from "@/api/auth.api";
import { ApiError, getErrorMessage, getFieldErrors } from "@/api/errors";

export default function SignUpPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const update =
    (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setFieldErrors({});

    // Kiểm tra phía client trước khi gọi API
    if (form.password.length < 8) {
      setFieldErrors({ password: "Password must be at least 8 characters" });
      return;
    }
    if (form.password !== form.confirm) {
      setFieldErrors({ confirm: "Passwords do not match" });
      return;
    }

    setLoading(true);
    try {
      const email = form.email.trim();
      await authApi.register({
        name: form.name.trim(),
        email,
        password: form.password,
      });
      navigate("/auth/check-email", { state: { email }, replace: true });
    } catch (err) {
      const fe = getFieldErrors(err);
      if (err instanceof ApiError && err.code === "EMAIL_TAKEN")
        fe.email = getErrorMessage(err);
      setFieldErrors(fe);
      if (Object.keys(fe).length === 0) setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <h1 className="text-3xl font-bold text-[#202020]">Sign up</h1>

      <form onSubmit={handleSubmit} className="mt-10 space-y-3.5">
        <FormField
          label="Name"
          required
          autoComplete="name"
          placeholder="Enter your name..."
          value={form.name}
          onChange={update("name")}
          error={fieldErrors.name}
        />
        <FormField
          label="Email"
          type="email"
          required
          autoComplete="email"
          placeholder="Enter your email..."
          value={form.email}
          onChange={update("email")}
          error={fieldErrors.email}
        />
        <FormField
          label="Password"
          type="password"
          required
          autoComplete="new-password"
          placeholder="Enter your password..."
          value={form.password}
          onChange={update("password")}
          error={fieldErrors.password}
        />
        <FormField
          label="Re-enter password"
          type="password"
          required
          autoComplete="new-password"
          placeholder="Re-enter your password..."
          value={form.confirm}
          onChange={update("confirm")}
          error={fieldErrors.confirm}
        />

        {error && <FormAlert>{error}</FormAlert>}

        <button
          type="submit"
          disabled={loading}
          className={`${primaryButton} mt-1`}
        >
          {loading ? "Creating account..." : "Sign up"}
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
        <Link to="/auth/login" className="text-[#d1372a] underline">
          Log in
        </Link>
      </div>
    </AuthLayout>
  );
}
