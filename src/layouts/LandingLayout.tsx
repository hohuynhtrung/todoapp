import { Outlet } from "react-router-dom";

export default function LandingLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfc] text-[#1F1F1F]">
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
