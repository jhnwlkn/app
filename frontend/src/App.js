import React from "react";
import "./index.css";
import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import AdminHidden from "./pages/AdminHidden";
import { PortfolioDataProvider } from "./context/PortfolioDataContext";
import { Toaster } from "./components/ui/sonner";
import { useTheme } from "./theme/ThemeProvider";
import { Moon, Sun } from "lucide-react";

function Layout({ children }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-30">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="text-sm font-semibold tracking-[0.25em] uppercase text-slate-200">
            John Wilken
          </Link>
          <div className="flex items-center gap-4">
            <nav className="hidden sm:flex items-center gap-4 text-xs text-slate-300">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `hover:text-sky-300 transition-colors ${
                    isActive ? "text-sky-300" : "text-slate-300"
                  }`
                }
              >
                Home
              </NavLink>
              <a
                href="#projects"
                className="hover:text-sky-300 transition-colors"
              >
                Projects
              </a>
              <a
                href="#experience"
                className="hover:text-sky-300 transition-colors"
              >
                Experience
              </a>
              <a
                href="#contact"
                className="hover:text-sky-300 transition-colors"
              >
                Contact
              </a>
            </nav>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-700 bg-slate-900/80 text-slate-300 hover:text-sky-300 hover:border-sky-400 transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1">{children}</div>

      <footer className="border-t border-slate-800 bg-slate-950/80 mt-8">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} John Wilken. Data Science & Machine
            Learning Portfolio.
          </p>
          <p className="text-[11px]">
            Built with React, Tailwind, and a custom admin dashboard.
          </p>
        </div>
      </footer>
      <Toaster richColors theme={theme === "dark" ? "dark" : "light"} />
    </div>
  );
}

function AppContent() {
  return (
    <PortfolioDataProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/adminhidden" element={<AdminHidden />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </PortfolioDataProvider>
  );
}

import { ThemeProvider } from "./theme/ThemeProvider";

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
