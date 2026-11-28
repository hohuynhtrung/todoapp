import LandingLayout from "@/layouts/LandingLayout";
import LandingPage from "@/pages/Landing/LandingPage";
import LoginPage from "@/pages/Auth/Login/LoginPage";
import SignUpPage from "@/pages/Auth/Signup/SignUpPage";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LandingLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth/login" element={<LoginPage />} />
          <Route path="/auth/signup" element={<SignUpPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
