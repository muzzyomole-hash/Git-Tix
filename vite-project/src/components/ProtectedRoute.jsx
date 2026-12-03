
import { Navigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();

  // LOADING SCREEN
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">

        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-10 text-center max-w-sm w-full">

          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <span className="text-3xl">🎟️</span>
          </div>

          <h2 className="text-xl font-extrabold text-slate-900">
            GateTix
          </h2>

          <p className="text-slate-500 mt-2">
            Checking your account...
          </p>

          <div className="w-8 h-8 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto mt-6" />

        </div>

      </div>
    );
  }

  // REDIRECT IF NOT LOGGED IN
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // ACCESS DENIED
  if (role && user.role !== role && user.role !== "admin") {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-12">

        <div className="bg-white max-w-lg w-full rounded-3xl shadow-xl border border-slate-200 overflow-hidden">

          {/* HEADER */}
          <div className="bg-slate-900 text-white p-8 text-center">

            <div className="w-20 h-20 bg-amber-400 rounded-full flex items-center justify-center mx-auto mb-5">
              <span className="text-4xl">🔒</span>
            </div>

            <h1 className="text-3xl font-extrabold">
              Access Denied
            </h1>

            <p className="text-slate-300 mt-2">
              This area is restricted.
            </p>

          </div>

          {/* MESSAGE */}
          <div className="p-8 text-center">

            <p className="text-slate-600 leading-relaxed">
              Sorry, you don't have permission to access this page.
              Your current account role is:
            </p>

            <div className="inline-block bg-amber-100 text-amber-700 font-bold px-5 py-2 rounded-full mt-5 capitalize">
              {user.role}
            </div>

            <p className="text-sm text-slate-500 mt-5">
              You need the <strong>{role}</strong> role to view this page.
            </p>

            <Link
              to="/"
              className="inline-block mt-7 bg-amber-400 text-slate-900 px-7 py-3 rounded-xl font-bold hover:bg-amber-500 transition"
            >
              Back to Events →
            </Link>

          </div>

        </div>

      </div>
    );
  }

  // ALLOW ACCESS
  return children;
}
