import Icons from "@/assets/icons";
import {
  BookOpen,
  Bot,
  ChevronDown,
  CircleHelp,
  CircleUserRound,
  Code,
  Download,
  LifeBuoy,
  Lightbulb,
  Lock,
  Puzzle,
  Sparkles,
  SwatchBook,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const INTEGRATION_ITEMS = [
  { label: "AI tools", to: "/integrations", icon: Sparkles },
  { label: "AI agents", to: "/ai", icon: Bot },
  { label: "Integrations", to: "/ai", icon: Puzzle },
  { label: "API", to: "/ai", icon: Code },
];

const RESOURCE_ITEMS = [
  { label: "Download apps", to: "/templates", icon: Download },
  { label: "Templates", to: "/guide", icon: SwatchBook },
  { label: "Teams Toolkit", to: "/help", icon: BookOpen },
  { label: "Customer stories", to: "/help", icon: CircleUserRound },
  { label: "Help center", to: "/help", icon: LifeBuoy },
  { label: "Security & trust", to: "/help", icon: Lock },
  { label: "Productivity methods + quiz", to: "/help", icon: CircleHelp },
  { label: "Inspiration Hub", to: "/help", icon: Lightbulb },
];

type DropdownKey = "integrations" | "resources";

export default function Header() {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleToggleClick = (menu: DropdownKey) => {
    setOpenDropdown((prev) => (prev === menu ? null : menu));
  };

  const closeDropdown = () => setOpenDropdown(null);

  return (
    <header
      className="sticky top-0 z-50 bg-[#fcfcfc] backdrop-blur-sm"
      onMouseLeave={closeDropdown}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center">
          <Link to="/" className="flex items-center gap-2.5 group">
            <img src={Icons.iconLogo} alt="Todoist" className="h-8 w-auto" />
          </Link>

          <div className="hidden lg:block h-6 w-px bg-gray-200 mx-6" />

          <nav className="hidden lg:flex items-center gap-1 text-[15px] font-medium text-[#1F1F1F]">
            <Link
              to="/individual"
              className="px-3.5 py-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Individual
            </Link>

            <Link
              to="/business"
              className="px-3.5 py-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Business
            </Link>

            {/* Dropdown Hover: Integrations & AI */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("integrations")}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "integrations"}
                onClick={() => handleToggleClick("integrations")}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <span>Integrations & AI</span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-600 transition-transform duration-150 ${
                    openDropdown === "integrations" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openDropdown === "integrations" && (
                <div className="absolute left-0 pt-1.5 w-56 z-50">
                  <div className="bg-white rounded-xl shadow-lg border border-gray-100 py-2">
                    {INTEGRATION_ITEMS.map(({ label, to, icon: Icon }) => (
                      <Link
                        key={label}
                        to={to}
                        onClick={closeDropdown}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#1F1F1F] hover:bg-gray-50 transition-colors"
                      >
                        <Icon className="w-4 h-4 text-gray-500 shrink-0" />
                        <span>{label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Dropdown Hover: Resources */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("resources")}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "resources"}
                onClick={() => handleToggleClick("resources")}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-600 transition-transform duration-150 ${
                    openDropdown === "resources" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openDropdown === "resources" && (
                <div className="absolute left-0 pt-1.5 w-64 z-50">
                  <div className="bg-white rounded-xl shadow-lg border border-gray-100 py-2">
                    {RESOURCE_ITEMS.map(({ label, to, icon: Icon }) => (
                      <Link
                        key={label}
                        to={to}
                        onClick={closeDropdown}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#1F1F1F] hover:bg-gray-50 transition-colors"
                      >
                        <Icon className="w-4 h-4 text-gray-500 shrink-0" />
                        <span>{label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/pricing"
              className="px-3.5 py-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Pricing
            </Link>
          </nav>
        </div>

        {/* Cụm bên phải: Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/auth/login"
            className="px-4 py-2.5 rounded-lg text-[15px] font-medium text-[#1F1F1F] hover:bg-gray-100 transition-colors"
          >
            Log in
          </Link>

          <Link
            to="/pricing"
            className="px-4 py-2.5 rounded-lg text-[15px] font-semibold text-white bg-[#E44332] hover:bg-[#D13726] active:scale-[0.99] transition-all shadow-xs"
          >
            Upgrade to Pro
          </Link>
        </div>

        {/* Nút Hamburger cho Mobile / Tablet */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-black hover:bg-gray-100"
          aria-label="Toggle Menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Menu xổ xuống trên Mobile */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-6 space-y-2">
          <Link
            to="/individual"
            className="block px-3 py-2 rounded-lg font-medium text-gray-800 hover:bg-gray-50"
          >
            Individual
          </Link>
          <Link
            to="/business"
            className="block px-3 py-2 rounded-lg font-medium text-gray-800 hover:bg-gray-50"
          >
            Business
          </Link>
          <Link
            to="/integrations"
            className="block px-3 py-2 rounded-lg font-medium text-gray-800 hover:bg-gray-50"
          >
            Integrations & AI
          </Link>
          <Link
            to="/resources"
            className="block px-3 py-2 rounded-lg font-medium text-gray-800 hover:bg-gray-50"
          >
            Resources
          </Link>
          <Link
            to="/pricing"
            className="block px-3 py-2 rounded-lg font-medium text-gray-800 hover:bg-gray-50"
          >
            Pricing
          </Link>
          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
            <Link
              to="/app"
              className="w-full text-center py-2.5 rounded-lg font-medium text-gray-800 border border-gray-200 hover:bg-gray-50"
            >
              Open Todoist
            </Link>
            <Link
              to="/pricing"
              className="w-full text-center py-2.5 rounded-lg font-semibold text-white bg-[#E44332] hover:bg-[#D13726]"
            >
              Upgrade to Pro
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
