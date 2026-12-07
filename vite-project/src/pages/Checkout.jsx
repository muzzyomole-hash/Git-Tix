
import { Link } from "react-router-dom";

export default function Checkout() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="bg-white max-w-lg w-full rounded-2xl shadow-sm border border-slate-200 p-8 text-center">

        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-5">
          🎟️
        </div>

        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-3">
          Checkout
        </h1>

        <p className="text-slate-500 leading-relaxed mb-6">
          Your checkout process is handled inside EventDetail.
          Reserve your tickets and proceed to payment to complete
          your booking.
        </p>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
          <p className="text-amber-800 text-sm font-medium">
            Your tickets are waiting! Complete your reservation
            to secure your place at the event.
          </p>
        </div>

        <Link
          to="/"
          className="inline-block bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-7 py-3 rounded-xl transition"
        >
          Explore Events
        </Link>

        <p className="text-xs text-slate-400 mt-6">
          © 2026 GateTix. All rights reserved.
        </p>

      </div>
    </div>
  );
}
