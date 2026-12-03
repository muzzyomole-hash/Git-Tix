
import { Link } from "react-router-dom";

export default function EventCard({ ev }) {
  return (
    <Link
      to={`/events/${ev.id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 block"
    >

      {/* EVENT IMAGE */}
      <div className="relative h-52 overflow-hidden bg-slate-900">

        <img
          src={ev.image_url || "https://picsum.photos/600/300"}
          alt={ev.title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* IMAGE OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />

        {/* CATEGORY */}
        <span className="absolute top-4 left-4 bg-amber-400 text-slate-900 text-xs font-bold px-3 py-1.5 rounded-full shadow">
          {ev.category || "Event"}
        </span>

        {/* FEATURED LABEL */}
        <span className="absolute bottom-4 left-4 text-white text-sm font-semibold">
          <span className="text-amber-400">●</span> Discover this event
        </span>

      </div>

      {/* EVENT DETAILS */}
      <div className="p-5">

        {/* TITLE */}
        <h2 className="text-xl font-extrabold text-slate-900 group-hover:text-amber-600 transition line-clamp-2">
          {ev.title}
        </h2>

        {/* VENUE */}
        <div className="flex items-center gap-2 mt-3 text-slate-500 text-sm">
          <span className="text-amber-500">📍</span>
          <p className="truncate">
            {ev.venue || "Venue to be announced"}
            {ev.city ? ` • ${ev.city}` : ""}
          </p>
        </div>

        {/* DATE */}
        {ev.start_time && (
          <div className="flex items-center gap-2 mt-2 text-slate-500 text-sm">
            <span className="text-amber-500">📅</span>
            <p>
              {new Date(ev.start_time).toLocaleDateString("en-NG", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>
        )}

        {/* DIVIDER */}
        <div className="border-t border-slate-100 my-5" />

        {/* PRICE AND BUTTON */}
        <div className="flex justify-between items-center gap-3">

          <div>
            <p className="text-xs text-slate-400 font-medium">
              TICKET PRICE
            </p>

            <p className="text-lg font-extrabold text-slate-900 mt-1">
              {ev.min_price != null && ev.min_price !== ""
                ? `₦${Number(ev.min_price).toLocaleString("en-NG")}`
                : "Free"}
            </p>
          </div>

          <span className="bg-slate-900 text-amber-400 px-4 py-2.5 rounded-xl text-sm font-bold group-hover:bg-amber-400 group-hover:text-slate-900 transition">
            View Event →
          </span>

        </div>

      </div>

    </Link>
  );
}
