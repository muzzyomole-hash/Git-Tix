
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ChangePassword() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const requirements = [
    {
      label: "At least 8 characters",
      valid: newPassword.length >= 8,
    },
    {
      label: "One uppercase letter (A-Z)",
      valid: /[A-Z]/.test(newPassword),
    },
    {
      label: "One number (0-9)",
      valid: /[0-9]/.test(newPassword),
    },
    {
      label: "One special character (@, #, $, !)",
      valid: /[^A-Za-z0-9]/.test(newPassword),
    },
  ];

  const passwordIsValid = requirements.every(
    (requirement) => requirement.valid
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!user) {
      setError("Please log in first.");
      return;
    }

    if (currentPassword !== user.password) {
      setError("Your current password is incorrect.");
      return;
    }

    if (!passwordIsValid) {
      setError("Your new password does not meet all the requirements.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Your new passwords do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      setError("Your new password must be different from your current password.");
      return;
    }

    updateUser({
      ...user,
      password: newPassword,
    });

    setMessage("Password changed successfully!");

    setTimeout(() => {
      navigate("/profile");
    }, 1500);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-2xl shadow-md text-center max-w-md w-full">
          <div className="text-4xl mb-4">🔒</div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            Login Required
          </h1>
          <p className="text-slate-500 mb-6">
            Please log in to change your password.
          </p>
          <Link
            to="/login"
            className="inline-block bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-6 py-3 rounded-lg transition"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">

      <div className="max-w-5xl mx-auto">

        {/* PAGE HEADER */}
        <div className="bg-slate-900 rounded-2xl p-7 md:p-9 mb-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-amber-400 text-sm font-semibold uppercase tracking-wider mb-2">
              Account Security
            </p>

            <h1 className="text-3xl md:text-4xl font-extrabold mb-3">
              Change Your Password
            </h1>

            <p className="text-slate-300 max-w-xl">
              Keep your GateTix account secure by creating a strong,
              unique password.
            </p>
          </div>

          <div className="absolute -right-12 -bottom-24 w-64 h-64 rounded-full border-[35px] border-amber-400/10" />
        </div>

        {/* FORM LAYOUT */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* SECURITY INFORMATION */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 h-full">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-2xl mb-4">
                🛡️
              </div>

              <h2 className="text-xl font-bold text-slate-900 mb-3">
                Stay Secure
              </h2>

              <p className="text-slate-500 text-sm leading-relaxed mb-5">
                A strong password helps protect your account and
                your ticket-booking information.
              </p>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <span className="text-amber-500">✓</span>
                  <p className="text-sm text-slate-600">
                    Use a unique password.
                  </p>
                </div>

                <div className="flex gap-3">
                  <span className="text-amber-500">✓</span>
                  <p className="text-sm text-slate-600">
                    Avoid sharing your password.
                  </p>
                </div>

                <div className="flex gap-3">
                  <span className="text-amber-500">✓</span>
                  <p className="text-sm text-slate-600">
                    Choose a combination of letters, numbers and symbols.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* PASSWORD FORM */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200">

              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900">
                  Update Password
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Enter your current password and choose a new one.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* CURRENT PASSWORD */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Current Password
                  </label>

                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter your current password"
                    className="w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition"
                    required
                  />
                </div>

                {/* NEW PASSWORD */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    New Password
                  </label>

                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter your new password"
                    className="w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition"
                    required
                  />
                </div>

                {/* PASSWORD REQUIREMENTS */}
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl">
                  <h3 className="font-bold text-slate-800 text-sm mb-4">
                    Password Requirements
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-3">
                    {requirements.map((requirement, index) => (
                      <div
                        key={index}
                        className={`flex items-center gap-2 text-sm ${
                          requirement.valid
                            ? "text-green-600"
                            : "text-slate-500"
                        }`}
                      >
                        <span className="font-bold">
                          {requirement.valid ? "✓" : "○"}
                        </span>

                        {requirement.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* CONFIRM PASSWORD */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Confirm New Password
                  </label>

                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your new password"
                    className="w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition"
                    required
                  />
                </div>

                {/* ERROR MESSAGE */}
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
                    {error}
                  </div>
                )}

                {/* SUCCESS MESSAGE */}
                {message && (
                  <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-sm">
                    ✓ {message}
                  </div>
                )}

                {/* BUTTONS */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={!passwordIsValid || !currentPassword || !confirmPassword}
                    className="flex-1 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold py-3 rounded-xl transition disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed"
                  >
                    Update Password
                  </button>

                  <Link
                    to="/profile"
                    className="flex-1 text-center bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold py-3 rounded-xl transition"
                  >
                    Cancel
                  </Link>
                </div>

              </form>
            </div>
          </div>

        </div>

        {/* FOOTER */}
        <p className="text-center text-sm text-slate-400 mt-8">
          © 2026 GateTix. All rights reserved.
        </p>

      </div>
    </div>
  );
}
