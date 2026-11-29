import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthProvider";
import GuestRoute from "@/routes/GuestRoute";
import ProtectedRoute from "@/routes/ProtectedRoute";
import LandingLayout from "@/layouts/LandingLayout";
import LandingPage from "@/pages/Landing/LandingPage";
import LoginPage from "@/pages/Auth/Login/LoginPage";
import SignUpPage from "@/pages/Auth/Signup/SignUpPage";
import CheckEmailPage from "@/pages/Auth/CheckEmail/CheckEmailPage";
import VerifyEmailPage from "@/pages/Auth/VerifyEmail/VerifyEmailPage";
import AppLayout from "@/layouts/AppLayout";
import AppPage from "@/pages/App/InboxPage";
import InboxPage from "@/pages/App/InboxPage";
import ComingSoonPage from "@/pages/App/ComingSoonPage";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<LandingLayout />}>
            {/* Đã đăng nhập thì vào thẳng /app */}
            <Route element={<GuestRoute />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/auth/login" element={<LoginPage />} />
              <Route path="/auth/signup" element={<SignUpPage />} />
            </Route>

            <Route path="/auth/check-email" element={<CheckEmailPage />} />
            <Route path="/auth/verify-email" element={<VerifyEmailPage />} />
          </Route>

          {/* Chưa đăng nhập thì về /auth/login */}
          <Route element={<ProtectedRoute />}>
            <Route path="/app" element={<AppLayout />}>
              <Route index element={<Navigate to="/app/inbox" replace />} />
              <Route path="inbox" element={<InboxPage />} />
              <Route path="today" element={<ComingSoonPage title="Today" />} />
              <Route
                path="upcoming"
                element={<ComingSoonPage title="Upcoming" />}
              />
              <Route path="*" element={<Navigate to="/app/inbox" replace />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
