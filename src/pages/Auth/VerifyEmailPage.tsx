import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import AuthLayout from "@/components/auth/AuthLayout";
import FormAlert from "@/components/auth/FormAlert";
import { primaryButton } from "@/components/auth/styles";
import { authApi } from "@/api/auth.api";
import { getErrorMessage } from "@/api/errors";

type State = { status: "loading" | "success" | "error"; message: string };

export default function VerifyEmailPage() {
  const [params] = useSearchParams();
  const token = params.get("token");

  const [state, setState] = useState<State>(
    token
      ? { status: "loading", message: "" }
      : { status: "error", message: "This verification link is invalid." },
  );

  // Token chỉ dùng được 1 lần; StrictMode (dev) chạy effect 2 lần nên cần chặn gọi trùng
  const called = useRef(false);

  useEffect(() => {
    if (!token || called.current) return;
    called.current = true;

    authApi
      .verifyEmail(token)
      .then(() => setState({ status: "success", message: "" }))
      .catch((err) =>
        setState({ status: "error", message: getErrorMessage(err) }),
      );
  }, [token]);

  return (
    <AuthLayout>
      {state.status === "loading" && (
        <>
          <h1 className="text-3xl font-bold text-[#202020]">
            Verifying your email...
          </h1>
          <p className="mt-6 text-[15px] text-[#202020]/70">
            Please wait a moment.
          </p>
        </>
      )}

      {state.status === "success" && (
        <>
          <h1 className="text-3xl font-bold text-[#202020]">Email verified!</h1>
          <p className="mt-6 text-[15px] leading-6 text-[#202020]/70">
            Your account is ready. Log in to start using Todoist.
          </p>
          <Link to="/auth/login" className={`${primaryButton} mt-8`}>
            Go to login
          </Link>
        </>
      )}

      {state.status === "error" && (
        <>
          <h1 className="text-3xl font-bold text-[#202020]">
            Verification failed
          </h1>
          <div className="mt-6">
            <FormAlert>{state.message}</FormAlert>
          </div>
          <p className="mt-4 text-[15px] leading-6 text-[#202020]/70">
            Log in to get a new verification email if your link has expired.
          </p>
          <Link to="/auth/login" className={`${primaryButton} mt-8`}>
            Go to login
          </Link>
        </>
      )}
    </AuthLayout>
  );
}
