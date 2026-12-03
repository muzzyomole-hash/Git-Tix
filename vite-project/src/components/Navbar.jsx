
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  const linkStyle = (path) =>
    `transition font-medium ${
      location.pathname === path
        ? "text-amber-400"
        : "text-slate-200 hover:text-amber-400"
    }`;

  const handleLogout = () => {
    logout();
    closeMenu();
  };

  return (
    <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-5 md:px-8">

        <div className="h-20 flex items-center justify-between">

          {/* LOGO */}
          <Link
            to="/"
            onClick={closeMenu}
            className="text-2xl md:text-3xl font-extrabold text-amber-400 tracking-tight"
          >
            GateTix <span>🎟️</span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center gap-7">

            <Link to="/" className={linkStyle("/")}>
              Events
            </Link>

            {user && (
              <>
                <Link to="/my-tickets" className={linkStyle("/my-tickets")}>
                  My Tickets
                </Link>

                <Link to="/profile" className={linkStyle("/profile")}>
                  Profile
                </Link>
              </>
            )}

            {user?.role === "organiser" && (
              <Link to="/organiser" className={linkStyle("/organiser")}>
                Organiser
              </Link>
            )}

            {user?.role === "admin" && (
              <Link to="/admin" className={linkStyle("/admin")}>
                Admin
              </Link>
            )}

          </div>

          {/* DESKTOP AUTH BUTTONS */}
          <div className="hidden lg:flex items-center gap-4">

            {user ? (
              <>
                <div className="bg-slate-800 border border-slate-700 rounded-full px-4 py-2">
                  <p className="text-sm font-semibold text-white">
                    {user.name || user.email}
                  </p>
                  <p className="text-xs text-amber-400 capitalize">
                    {user.role}
                  </p>
                </div>

                <button
                  onClick={handleLogout}
                  className="bg-amber-400 text-slate-900 px-5 py-2.5 rounded-xl font-bold hover:bg-amber-500 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="border border-slate-500 px-5 py-2.5 rounded-xl font-semibold hover:border-amber-400 hover:text-amber-400 transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-amber-400 text-slate-900 px-5 py-2.5 rounded-xl font-bold hover:bg-amber-500 transition shadow-sm"
                >
                  Get Started
                </Link>
              </>
            )}

          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-amber-400 p-2 rounded-lg hover:bg-slate-800 transition"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>

        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="lg:hidden border-t border-slate-700 py-5 space-y-5">

            <div className="flex flex-col gap-4">

              <Link
                to="/"
                onClick={closeMenu}
                className={linkStyle("/")}
              >
                Events
              </Link>

              {user && (
                <>
                  <Link
                    to="/my-tickets"
                    onClick={closeMenu}
                    className={linkStyle("/my-tickets")}
                  >
                    My Tickets
                  </Link>

                  <Link
                    to="/profile"
                    onClick={closeMenu}
                    className={linkStyle("/profile")}
                  >
                    Profile
                  </Link>
                </>
              )}

              {user?.role === "organiser" && (
                <Link
                  to="/organiser"
                  onClick={closeMenu}
                  className={linkStyle("/organiser")}
                >
                  Organiser Dashboard
                </Link>
              )}

              {user?.role === "admin" && (
                <Link
                  to="/admin"
                  onClick={closeMenu}
                  className={linkStyle("/admin")}
                >
                  Admin Dashboard
                </Link>
              )}

            </div>

            <div className="border-t border-slate-700 pt-5">

              {user ? (
                <div className="space-y-4">

                  <div>
                    <p className="font-semibold">
                      {user.name || user.email}
                    </p>
                    <p className="text-sm text-amber-400 capitalize">
                      {user.role}
                    </p>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="w-full bg-amber-400 text-slate-900 py-3 rounded-xl font-bold hover:bg-amber-500 transition"
                  >
                    Logout
                  </button>

                </div>
              ) : (
                <div className="flex flex-col gap-3">

                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="text-center border border-slate-500 py-3 rounded-xl font-semibold hover:border-amber-400 transition"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="text-center bg-amber-400 text-slate-900 py-3 rounded-xl font-bold hover:bg-amber-500 transition"
                  >
                    Get Started
                  </Link>

                </div>
              )}

            </div>

          </div>
        )}

      </div>

    </nav>
  );
}
