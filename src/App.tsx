import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthProvider";
import GuestRoute from "@/routes/GuestRoute";
import ProtectedRoute from "@/routes/ProtectedRoute";
import LandingLayout from "@/layouts/LandingLayout";
import LandingPage from "@/pages/Landing/LandingPage";
import LoginPage from "@/pages/Auth/LoginPage";
import SignUpPage from "@/pages/Auth/SignUpPage";
import CheckEmailPage from "@/pages/Auth/CheckEmailPage";
import VerifyEmailPage from "@/pages/Auth/VerifyEmailPage";
import AppLayout from "@/layouts/AppLayout";
import InboxPage from "@/pages/App/InboxPage";
import TodayPage from "@/pages/App/TodayPage";
import NotificationsPage from "@/pages/App/NotificationsPage";
import UpcomingPage from "@/pages/App/UpcomingPage";
import ForgotPasswordPage from "@/pages/Auth/ForgotPasswordPage";
import ResetPasswordPage from "@/pages/Auth/ResetPasswordPage";
import ProjectPage from "@/pages/App/ProjectPage";
import CompletedPage from "@/pages/App/CompletedPage";
import FiltersLabelsPage from "@/pages/App/FiltersLabelsPage";
import LabelPage from "@/pages/App/LabelPage";
import FilterPage from "@/pages/App/FilterPage";
import SettingsPage from "@/pages/App/SettingsPage";
import SharedProjectPage from "@/pages/Shared/SharedProjectPage";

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
            <Route
              path="/auth/forgot-password"
              element={<ForgotPasswordPage />}
            />
            <Route
              path="/auth/reset-password"
              element={<ResetPasswordPage />}
            />
            <Route path="/shared/:token" element={<SharedProjectPage />} />
          </Route>

          {/* Chưa đăng nhập thì về /auth/login */}
          <Route element={<ProtectedRoute />}>
            <Route path="/app" element={<AppLayout />}>
              <Route index element={<Navigate to="/app/inbox" replace />} />
              <Route path="inbox" element={<InboxPage />} />
              <Route path="today" element={<TodayPage />} />
              <Route path="upcoming" element={<UpcomingPage />} />
              <Route path="notifications" element={<NotificationsPage />} />
              <Route path="project/:projectId" element={<ProjectPage />} />
              <Route path="completed" element={<CompletedPage />} />
              <Route path="filters-labels" element={<FiltersLabelsPage />} />
              <Route path="label/:labelId" element={<LabelPage />} />
              <Route path="filter/:filterId" element={<FilterPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/app/inbox" replace />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
