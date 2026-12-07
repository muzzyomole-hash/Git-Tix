
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useToast } from "../context/ToastContext";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "attendee",
  });

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { showToast } = useToast();

  // Password validation
  const passwordChecks = {
    length: form.password.length >= 8,
    uppercase: /[A-Z]/.test(form.password),
    number: /[0-9]/.test(form.password),
    special: /[^A-Za-z0-9]/.test(form.password),
  };

  const passwordIsValid =
    Object.values(passwordChecks).every(Boolean);

  // Update form fields
  const updateForm = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Register user
  const handleRegister = (e) => {
    e.preventDefault();

    if (!passwordIsValid) {
      showToast(
        "Password must be at least 8 characters and include an uppercase letter, a number and a special character.",
        "error"
      );
      return;
    }

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim().toLowerCase();

    if (!trimmedName || !trimmedEmail) {
      showToast("Please enter your name and email address.", "error");
      return;
    }

    let users = [];

    try {
      users = JSON.parse(
        localStorage.getItem("gatetix_users") || "[]"
      );

      if (!Array.isArray(users)) {
        users = [];
      }
    } catch (error) {
      console.error("Error reading registered users:", error);
      showToast("Could not access user accounts. Please try again.", "error");
      return;
    }

    const existingUser = users.find(
      (user) => user.email?.toLowerCase() === trimmedEmail
    );

    if (existingUser) {
      showToast("This email is already registered!", "error");
      return;
    }

    const newUser = {
      ...form,
      name: trimmedName,
      email: trimmedEmail,
    };

    users.push(newUser);

    try {
      localStorage.setItem(
        "gatetix_users",
        JSON.stringify(users)
      );

      showToast(
        "Account created successfully! Please login.",
        "success"
      );

      navigate("/login");
    } catch (error) {
      console.error("Registration error:", error);
      showToast("Could not create your account. Please try again.", "error");
    }
  };

  const inputStyle =
    "w-full bg-slate-50 border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition";

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200">

        {/* LEFT SIDE - WELCOME SECTION */}
        <div className="bg-slate-900 text-white p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">

          <div className="relative z-10">

            <Link
              to="/"
              className="text-3xl font-extrabold text-amber-400"
            >
              GateTix 🎟️
            </Link>

            <div className="mt-20">

              <span className="inline-block bg-amber-400 text-slate-900 text-xs font-bold px-4 py-2 rounded-full mb-6">
                JOIN THE EXPERIENCE
              </span>

              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                Your Journey
                <span className="text-amber-400 block">
                  Starts Here.
                </span>
              </h1>

              <p className="text-slate-300 mt-6 leading-relaxed">
                Create your GateTix account and unlock exciting
                events, unforgettable experiences and easy
                ticket management.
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

        {/* RIGHT SIDE - REGISTRATION FORM */}
        <div className="p-8 md:p-12">

          <div className="mb-8">

            <p className="text-amber-600 font-bold text-sm uppercase tracking-wider mb-2">
              CREATE YOUR ACCOUNT
            </p>

            <h2 className="text-3xl font-extrabold text-slate-900">
              Get Started
            </h2>

            <p className="text-slate-500 mt-2">
              Fill in your details to join GateTix.
            </p>

          </div>

          <form onSubmit={handleRegister} className="space-y-5">

            {/* FULL NAME */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                className={inputStyle}
                value={form.name}
                onChange={updateForm}
                required
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className={inputStyle}
                value={form.email}
                onChange={updateForm}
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
                  name="password"
                  placeholder="Create a strong password"
                  className={`${inputStyle} pr-20`}
                  value={form.password}
                  onChange={updateForm}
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

            {/* PASSWORD REQUIREMENTS */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">

              <p className="font-bold text-slate-900 text-sm mb-3">
                Password Requirements
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                <p className={`text-xs font-medium ${
                  passwordChecks.length
                    ? "text-green-600"
                    : "text-slate-500"
                }`}>
                  {passwordChecks.length ? "✓" : "○"} At least 8 characters
                </p>

                <p className={`text-xs font-medium ${
                  passwordChecks.uppercase
                    ? "text-green-600"
                    : "text-slate-500"
                }`}>
                  {passwordChecks.uppercase ? "✓" : "○"} Uppercase letter (A-Z)
                </p>

                <p className={`text-xs font-medium ${
                  passwordChecks.number
                    ? "text-green-600"
                    : "text-slate-500"
                }`}>
                  {passwordChecks.number ? "✓" : "○"} Number (0-9)
                </p>

                <p className={`text-xs font-medium ${
                  passwordChecks.special
                    ? "text-green-600"
                    : "text-slate-500"
                }`}>
                  {passwordChecks.special ? "✓" : "○"} Special character (@, #, !)
                </p>

              </div>

              {form.password && (
                <p className={`text-xs font-bold mt-4 ${
                  passwordIsValid
                    ? "text-green-600"
                    : "text-amber-600"
                }`}>
                  {passwordIsValid
                    ? "✓ Your password is strong!"
                    : "Keep going! Complete all requirements."}
                </p>
              )}

            </div>

            {/* ACCOUNT ROLE */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Choose Account Type
              </label>

              <select
                name="role"
                className={inputStyle}
                value={form.role}
                onChange={updateForm}
              >
                <option value="attendee">
                  Attendee - I want to buy tickets
                </option>

                <option value="organiser">
                  Organiser - I want to create events
                </option>
              </select>
            </div>

            {/* REGISTER BUTTON */}
            <button
              type="submit"
              disabled={!passwordIsValid}
              className="w-full bg-amber-400 text-slate-900 py-4 rounded-xl font-bold hover:bg-amber-500 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create My Account →
            </button>

          </form>

          {/* LOGIN LINK */}
          <div className="mt-8 pt-6 border-t border-slate-200 text-center">

            <p className="text-sm text-slate-500">
              Already have an account?

              <Link
                to="/login"
                className="text-amber-600 font-bold ml-1 hover:text-amber-700"
              >
                Login
              </Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}
