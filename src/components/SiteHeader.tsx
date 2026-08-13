import { Link, useRouterState } from "@tanstack/react-router";
import { navItems } from "../data";
import { useState } from "react";

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200/80">
      <div className="max-w-[1280px] mx-auto px-6 h-18 flex items-center justify-between">
        <Link
          className="flex items-center gap-2.5 text-2xl font-serif font-bold text-[#0D3B36]"
          to="/"
        >
          <span className="w-8 h-8 rounded-full bg-[#0D3B36]/10 text-[#0D3B36] flex items-center justify-center text-lg">
            <span className="material-symbols-outlined text-xl">explore</span>
          </span>
          Voyage
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                to={item.href}
                className={`py-1 relative transition-colors ${
                  active
                    ? "text-[#A85526] font-semibold"
                    : "hover:text-[#0D3B36]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#A85526] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden sm:flex items-center gap-4">
          <Link
            className="text-sm font-medium text-gray-700 hover:text-[#0D3B36] px-3 py-2"
            to="/login"
          >
            Sign In
          </Link>
          <Link
            style={{ color: "white" }}
            className="text-sm font-semibold bg-[#0D3B36] text-white px-5 py-2.5 rounded-full hover:bg-[#082824] transition-colors"
            to="/register"
          >
            Register
          </Link>
        </div>

        <button
          className="md:hidden p-2 text-gray-600 focus:outline-none"
          type="button"
          aria-label="Open menu"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="material-symbols-outlined">
            {mobileMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-6 py-4 space-y-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-gray-700 py-1"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-gray-100 flex gap-3">
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-semibold text-gray-700 border border-gray-200 px-4 py-2 rounded-xl flex-1 text-center"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              style={{ color: "white" }}
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-semibold bg-[#0D3B36] text-white px-4 py-2 rounded-xl flex-1 text-center"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
