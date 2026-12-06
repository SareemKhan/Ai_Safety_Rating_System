import React, { useState, useEffect } from "react";
import { Shield, Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "../ThemeContext";
import NavLink from "./NavLink";

const Navigation = ({
  currentPage,
  onNavigate,
  isLoggedIn,
  userName,
  userRole,
  onLogout,
}) => {
  const { theme, toggleTheme } = useTheme();
  const [pendingCount, setPendingCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll for navbar glass effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch the number of pending feedbacks to show in the badge
  useEffect(() => {
    if (!isLoggedIn) {
      setPendingCount(0);
      return;
    }

    const fetchPendingCount = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(
          "http://localhost:5000/api/pending-feedback",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setPendingCount(data.length);
        }
      } catch (err) {
        console.error("Failed to fetch pending feedback count");
      }
    };

    fetchPendingCount();
  }, [isLoggedIn, currentPage]);

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-lg shadow-indigo-500/5 dark:shadow-indigo-500/10 border-b border-slate-200/50 dark:border-slate-700/50"
          : "bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => onNavigate("landing")}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-all duration-300 group-hover:scale-105">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold gradient-text tracking-tight">
              SafeTravel
            </span>
          </div>

          {/* Links and Auth */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink
              onClick={() => onNavigate("rating")}
              active={currentPage === "rating"}
            >
              Check Safety
            </NavLink>

            {/* STRICT ROLE CHECK: Only standard users see Crime Insights */}
            {userRole === "user" && (
              <NavLink
                onClick={() => onNavigate("insights")}
                active={currentPage === "insights"}
              >
                Crime Insights
              </NavLink>
            )}

            <NavLink
              onClick={() => onNavigate("how-it-works")}
              active={currentPage === "how-it-works"}
            >
              How It Works
            </NavLink>
            <NavLink
              onClick={() => onNavigate("about")}
              active={currentPage === "about"}
            >
              About
            </NavLink>

            {/* Feedback Link with Notification Badge */}
            <NavLink
              onClick={() => onNavigate("feedback")}
              active={currentPage === "feedback"}
            >
              <div className="relative inline-block">
                Feedback
                {pendingCount > 0 && (
                  <span className="absolute -top-2 -right-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm border-2 border-white dark:border-slate-900 animate-pulse">
                    {pendingCount}
                  </span>
                )}
              </div>
            </NavLink>

            {/* SPECIAL ADMIN LINK */}
            {userRole === "admin" && (
              <button
                onClick={() => onNavigate("admin-dashboard")}
                className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-all duration-200 border ${
                  currentPage === "admin-dashboard"
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-transparent shadow-md shadow-indigo-500/25"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700"
                }`}
              >
                Admin Panel
              </button>
            )}

            {/* SPECIAL EMPLOYEE LINK */}
            {userRole === "employee" && (
              <button
                onClick={() => onNavigate("employee-dashboard")}
                className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-all duration-200 border ${
                  currentPage === "employee-dashboard"
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-transparent shadow-md shadow-blue-500/25"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700"
                }`}
              >
                Agent Portal
              </button>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 ml-1"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* Authentication Section */}
            <div className="pl-4 ml-2 border-l border-slate-200 dark:border-slate-700 flex items-center gap-3">
              {isLoggedIn ? (
                <>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Hi, {userName?.split(" ")[0]}
                  </span>
                  <button
                    onClick={onLogout}
                    className="px-4 py-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-lg transition-colors font-medium text-sm"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => onNavigate("auth")}
                  className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-lg hover:from-indigo-700 hover:to-violet-700 transition-all duration-200 font-semibold text-sm shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/30"
                >
                  Log In / Sign Up
                </button>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-700 animate-fade-in">
          <div className="px-4 py-4 space-y-2">
            {["rating", "how-it-works", "about", "feedback"].map((page) => (
              <button
                key={page}
                onClick={() => { onNavigate(page); setMobileMenuOpen(false); }}
                className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === page
                    ? "bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                {page.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase()).replace("How It Works", "How It Works")}
              </button>
            ))}
            {!isLoggedIn && (
              <button
                onClick={() => { onNavigate("auth"); setMobileMenuOpen(false); }}
                className="w-full mt-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-lg font-semibold text-sm"
              >
                Log In / Sign Up
              </button>
            )}
            {isLoggedIn && (
              <button
                onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                className="w-full mt-2 px-4 py-2.5 text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 rounded-lg font-medium text-sm"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
