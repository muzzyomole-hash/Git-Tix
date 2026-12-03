
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    try {
      const user = login(email.trim(), password);

      if (user.role === "admin") {
        navigate("/admin");
      } else if (user.role === "organiser") {
        navigate("/organiser");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError(err.message || "Login failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200">

        {/* LEFT SIDE - WELCOME SECTION */}
        <div className="bg-slate-900 text-white p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">

          <div className="relative z-10">

            <Link to="/" className="text-3xl font-extrabold text-amber-400">
              GateTix 🎟️
            </Link>

            <div className="mt-20">
              <span className="inline-block bg-amber-400 text-slate-900 text-xs font-bold px-4 py-2 rounded-full mb-6">
                WELCOME BACK
              </span>

              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                Your Next
                <span className="text-amber-400 block">
                  Experience
                </span>
                Awaits.
              </h1>

              <p className="text-slate-300 mt-6 leading-relaxed">
                Sign in to discover exciting events, manage your
                bookings and keep your unforgettable experiences
                organised in one place.
              </p>
            </div>

          </div>

          <div className="relative z-10 mt-16">
            <p className="text-slate-400 text-sm">
              Discover events. Create memories.
            </p>
          </div>

          {/* Decorative circles */}
          <div className="absolute -right-24 -bottom-24 w-80 h-80 border-[40px] border-amber-400/10 rounded-full" />
          <div className="absolute right-10 top-10 w-32 h-32 border-[20px] border-white/5 rounded-full" />

        </div>

        {/* RIGHT SIDE - LOGIN FORM */}
        <div className="p-8 md:p-12 flex flex-col justify-center">

          <div className="mb-8">
            <p className="text-amber-600 font-bold text-sm uppercase tracking-wider mb-2">
              ACCOUNT ACCESS
            </p>

            <h2 className="text-3xl font-extrabold text-slate-900">
              Login to GateTix
            </h2>

            <p className="text-slate-500 mt-2">
              Enter your details to access your account.
            </p>
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl mb-6 text-sm">
              <p className="font-semibold">Login unsuccessful</p>
              <p className="mt-1">{error}</p>
            </div>
          )}

          {/* LOGIN FORM */}
          <form onSubmit={handleLogin} className="space-y-5">

            {/* EMAIL */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                required
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-slate-50 border border-slate-200 p-4 pr-20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-amber-600 hover:text-amber-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-amber-400 text-white hover:text-slate-900 py-4 rounded-xl font-bold transition duration-300 shadow-md"
            >
              Login to Account →
            </button>

          </form>

          {/* REGISTER LINK */}
          <div className="mt-8 pt-6 border-t border-slate-200 text-center">
            <p className="text-sm text-slate-500">
              Don't have an account yet?
              <Link
                to="/register"
                className="text-amber-600 font-bold ml-1 hover:text-amber-700"
              >
                Create an account
              </Link>
            </p>
          </div>

          <p className="text-center text-xs text-slate-400 mt-8">
            © 2026 GateTix. All rights reserved.
          </p>

        </div>

      </div>
    </div>
  );
}
