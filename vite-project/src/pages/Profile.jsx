
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, updateUser } = useAuth();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [photo, setPhoto] = useState(user?.photo || "");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Update fields when user information changes
  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
      setPhoto(user.photo || "");
    }
  }, [user]);

  // Upload profile photo
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }

    if (file.size > 1024 * 1024) {
      setError("Please choose an image smaller than 1MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setPhoto(reader.result);
      setError("");
      setMessage("");
    };

    reader.onerror = () => {
      setError("Could not read this image. Please try another one.");
    };

    reader.readAsDataURL(file);
  };

  // Save profile changes
  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName || !trimmedEmail) {
      setError("Name and email are required.");
      return;
    }

    const users = JSON.parse(
      localStorage.getItem("gatetix_users") || "[]"
    );

    const emailTaken = users.some(
      u =>
        u.email.toLowerCase() === trimmedEmail &&
        u.email.toLowerCase() !== user.email.toLowerCase()
    );

    if (emailTaken) {
      setError("This email address is already being used.");
      return;
    }

    const updatedUser = {
      ...user,
      name: trimmedName,
      email: trimmedEmail,
      photo,
    };

    try {
      updateUser(updatedUser);
      setMessage("Your profile has been updated successfully!");
    } catch (err) {
      console.error("Profile update error:", err);
      setError("Could not save your changes. Please try again.");
    }
  };

  // If user is not logged in
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-10 text-center max-w-md w-full">

          <div className="text-5xl mb-4">👤</div>

          <h2 className="text-2xl font-extrabold text-slate-900">
            Login Required
          </h2>

          <p className="text-slate-500 mt-3 mb-6">
            Please log in to view and manage your profile.
          </p>

          <Link
            to="/login"
            className="inline-block bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-7 py-3 rounded-xl transition"
          >
            Login to GateTix →
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">

      {/* PAGE HEADER */}
      <section className="bg-slate-900 text-white py-12 px-6">
        <div className="max-w-5xl mx-auto">

          <span className="inline-block bg-amber-400 text-slate-900 text-xs font-bold px-4 py-2 rounded-full mb-4">
            ACCOUNT SETTINGS
          </span>

          <h1 className="text-3xl md:text-4xl font-extrabold">
            My Profile
          </h1>

          <p className="text-slate-300 mt-3">
            Manage your personal information and account security.
          </p>

        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="max-w-5xl mx-auto px-5 md:px-6 py-12">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">

          {/* LEFT PROFILE CARD */}
          <div className="bg-slate-900 text-white rounded-2xl p-7 shadow-sm h-fit">

            <div className="flex flex-col items-center text-center">

              {/* PROFILE IMAGE */}
              <div className="w-32 h-32 rounded-full overflow-hidden bg-amber-400 border-4 border-white/20 flex items-center justify-center">

                {photo ? (
                  <img
                    src={photo}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-5xl font-extrabold text-slate-900">
                    {name.charAt(0).toUpperCase() || "U"}
                  </span>
                )}

              </div>

              <h2 className="text-xl font-bold mt-5">
                {user.name}
              </h2>

              <p className="text-slate-300 text-sm mt-1 break-all">
                {user.email}
              </p>

              <span className="mt-4 bg-amber-400 text-slate-900 px-4 py-2 rounded-full text-xs font-bold capitalize">
                {user.role}
              </span>

            </div>

            <div className="border-t border-white/10 mt-7 pt-6">

              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-3">
                Account Overview
              </p>

              <p className="text-sm text-slate-300 leading-relaxed">
                Keep your GateTix account information up to date
                so you can manage your event bookings easily.
              </p>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-2 space-y-7">

            {/* EDIT PROFILE FORM */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

              <div className="bg-slate-900 text-white p-6">
                <p className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
                  PERSONAL INFORMATION
                </p>

                <h2 className="text-2xl font-extrabold">
                  Edit Your Profile
                </h2>

                <p className="text-slate-300 text-sm mt-2">
                  Update your details below.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="p-6 md:p-8 space-y-6"
              >

                {/* PHOTO UPLOAD */}
                <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-slate-200">

                  <div className="w-24 h-24 rounded-full overflow-hidden bg-amber-400 flex items-center justify-center flex-shrink-0">

                    {photo ? (
                      <img
                        src={photo}
                        alt="Profile preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-4xl font-bold text-slate-900">
                        {name.charAt(0).toUpperCase() || "U"}
                      </span>
                    )}

                  </div>

                  <div className="text-center sm:text-left">

                    <h3 className="font-bold text-slate-900">
                      Profile Photo
                    </h3>

                    <p className="text-sm text-slate-500 mt-1 mb-3">
                      Choose a photo to personalise your account.
                    </p>

                    <label className="inline-block bg-slate-900 hover:bg-amber-400 text-white hover:text-slate-900 px-5 py-2.5 rounded-xl font-semibold text-sm cursor-pointer transition">
                      Upload Photo

                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </label>

                    <p className="text-xs text-slate-400 mt-2">
                      JPG, PNG or other image formats. Maximum 1MB.
                    </p>

                  </div>

                </div>

                {/* NAME */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setMessage("");
                    }}
                    placeholder="Enter your full name"
                    className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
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
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setMessage("");
                    }}
                    placeholder="Enter your email address"
                    className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                    required
                  />
                </div>

                {/* ROLE */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Account Role
                  </label>

                  <input
                    type="text"
                    value={user.role}
                    disabled
                    className="w-full border border-slate-200 bg-slate-100 text-slate-500 rounded-xl p-4 capitalize cursor-not-allowed"
                  />

                  <p className="text-xs text-slate-400 mt-2">
                    Your account role cannot be changed here.
                  </p>
                </div>

                {/* ERROR MESSAGE */}
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
                    <span className="font-bold">Error:</span> {error}
                  </div>
                )}

                {/* SUCCESS MESSAGE */}
                {message && (
                  <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-sm">
                    ✓ {message}
                  </div>
                )}

                {/* SAVE BUTTON */}
                <button
                  type="submit"
                  className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold py-4 rounded-xl transition shadow-sm"
                >
                  Save Profile Changes →
                </button>

              </form>

            </section>

            {/* PASSWORD AND SECURITY */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">

              <div className="flex items-start gap-4">

                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                  🔒
                </div>

                <div className="flex-1">

                  <p className="text-amber-600 text-xs font-bold uppercase tracking-wider mb-2">
                    ACCOUNT SECURITY
                  </p>

                  <h2 className="text-xl font-extrabold text-slate-900">
                    Password & Security
                  </h2>

                  <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                    Keep your account secure by changing your
                    password regularly.
                  </p>

                  <Link
                    to="/change-password"
                    className="inline-block mt-5 bg-slate-900 hover:bg-amber-400 text-white hover:text-slate-900 font-bold px-6 py-3 rounded-xl transition"
                  >
                    Change Password →
                  </Link>

                </div>

              </div>

            </section>

          </div>

        </div>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-6 px-6 text-center text-sm">
        © 2026 GateTix. All rights reserved.
      </footer>

    </div>
  );
}
