import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// Sample events
const sampleEvents = [
  {
    id: "1",
    title: "Lagos Music Festival",
    category: "concert",
    venue: "Eko Convention Centre, Lagos",
    start_time: "2027-01-15T18:00:00",
    min_price: 5000,
    available: 65,
    image_url:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600",
  },
  {
    id: "2",
    title: "Tech Innovation Conference",
    category: "conference",
    venue: "Landmark Centre, Lagos",
    start_time: "2027-02-20T10:00:00",
    min_price: 10000,
    available: 115,
    image_url:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600",
  },
  {
    id: "3",
    title: "Football Championship",
    category: "sports",
    venue: "National Stadium, Lagos",
    start_time: "2027-03-10T16:00:00",
    min_price: 3000,
    available: 190,
    image_url:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600",
  },
  {
    id: "4",
    title: "Web Development Workshop",
    category: "workshop",
    venue: "Yaba, Lagos",
    start_time: "2027-04-05T09:00:00",
    min_price: 7000,
    available: 40,
    image_url:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
  },
  {
    id: "5",
    title: "Afrobeats Live Concert",
    category: "concert",
    venue: "Tafawa Balewa Square, Lagos",
    start_time: "2027-05-12T19:00:00",
    min_price: 8000,
    available: 90,
    image_url:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600",
  },
  {
    id: "6",
    title: "Business Leadership Summit",
    category: "conference",
    venue: "Victoria Island, Lagos",
    start_time: "2027-06-18T11:00:00",
    min_price: 15000,
    available: 75,
    image_url:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600",
  },
];

const categories = [
  { name: "All Events", value: "", icon: "✨" },
  { name: "Concerts", value: "concert", icon: "🎵" },
  { name: "Conferences", value: "conference", icon: "💼" },
  { name: "Sports", value: "sports", icon: "⚽" },
  { name: "Workshops", value: "workshop", icon: "💻" },
];

export default function Home() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  // Load sample and organiser-created events
  useEffect(() => {
    const loadEvents = () => {
      try {
        const savedEvents =
          JSON.parse(localStorage.getItem("gatetix_events")) || [];

        setEvents([...sampleEvents, ...savedEvents]);
      } catch (error) {
        console.error("Error loading events:", error);
        setEvents(sampleEvents);
      }
    };

    loadEvents();

    window.addEventListener("storage", loadEvents);

    return () => {
      window.removeEventListener("storage", loadEvents);
    };
  }, []);

  // Search and filter
  const filteredEvents = events.filter((ev) => {
    const matchesSearch =
      ev.title?.toLowerCase().includes(search.toLowerCase()) ||
      ev.venue?.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "" || ev.category?.toLowerCase() === category.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-100">
      {/* HERO SECTION */}
      <section className="bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block bg-amber-400 text-slate-900 text-xs font-bold px-4 py-2 rounded-full mb-6">
              YOUR NEXT EXPERIENCE STARTS HERE
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Discover Events.
              <span className="text-amber-400 block">Create Memories.</span>
            </h1>

            <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-2xl">
              From unforgettable concerts to exciting sports events and
              inspiring conferences, find experiences worth looking forward to.
            </p>

            <a
              href="#events"
              className="inline-block bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-8 py-4 rounded-xl transition"
            >
              Explore Events →
            </a>
          </div>

          {/* Decorative circles */}
          <div className="absolute -right-20 -bottom-40 w-96 h-96 border-[45px] border-amber-400/10 rounded-full" />
          <div className="absolute right-32 top-10 w-40 h-40 border-[25px] border-white/5 rounded-full" />
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main id="events" className="max-w-7xl mx-auto px-5 md:px-6 py-14">
        {/* SECTION HEADING */}
        <div className="mb-8">
          <p className="text-amber-600 font-bold text-sm uppercase tracking-wider mb-2">
            FIND YOUR EXPERIENCE
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Explore Upcoming Events
          </h2>

          <p className="text-slate-500 mt-3">
            Find something exciting happening near you.
          </p>
        </div>

        {/* SEARCH BAR */}
        <div className="bg-white p-4 md:p-5 rounded-2xl shadow-sm border border-slate-200 mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Search Events
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">
                  🔍
                </span>

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by event name or location..."
                  className="w-full bg-slate-50 border border-slate-200 p-4 pl-12 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
              >
                <option value="">All Categories</option>
                <option value="concert">Concert</option>
                <option value="conference">Conference</option>
                <option value="sports">Sports</option>
                <option value="workshop">Workshop</option>
              </select>
            </div>
          </div>
        </div>

        {/* CATEGORY BUTTONS */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-6">
          {categories.map((item) => (
            <button
              key={item.value}
              onClick={() => setCategory(item.value)}
              className={`flex-shrink-0 px-5 py-3 rounded-xl font-semibold transition ${
                category === item.value
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-amber-400"
              }`}
            >
              <span className="mr-2">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </div>

        {/* EVENT COUNT */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Events You Might Love
            </h3>

            <p className="text-sm text-slate-500 mt-1">
              Showing {filteredEvents.length} events
            </p>
          </div>

          {(search || category) && (
            <button
              onClick={() => {
                setSearch("");
                setCategory("");
              }}
              className="text-amber-600 font-semibold hover:text-amber-700 text-sm"
            >
              Clear Filters ✕
            </button>
          )}
        </div>

        {/* EVENT CARDS */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredEvents.map((ev) => (
              <Link
                key={ev.id}
                to={`/events/${ev.id}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >
                {/* EVENT IMAGE */}
                <div className="relative overflow-hidden">
                  <img
                    src={
                      ev.image_url ||
                      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600"
                    }
                    alt={ev.title}
                    className="h-56 w-full object-cover group-hover:scale-105 transition duration-500"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600";
                    }}
                  />

                  <span className="absolute top-4 left-4 bg-amber-400 text-slate-900 text-xs font-bold px-3 py-2 rounded-full capitalize">
                    {ev.category || "Event"}
                  </span>
                </div>

                {/* EVENT INFORMATION */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition line-clamp-2">
                    {ev.title}
                  </h3>

                  <div className="space-y-2 mt-4 text-sm text-slate-500">
                    <p className="flex items-center gap-2">
                      <span>📅</span>
                      {new Date(ev.start_time).toLocaleString()}
                    </p>

                    <p className="flex items-center gap-2">
                      <span>📍</span>
                      {ev.venue}
                    </p>
                  </div>

                  <div className="border-t border-slate-100 mt-5 pt-4 flex justify-between items-center gap-2">
                    <div>
                      <p className="text-xs text-slate-400">Starting from</p>

                      <p className="text-xl font-extrabold text-slate-900">
                        ₦{Number(ev.min_price || 5000).toLocaleString()}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-slate-400">Availability</p>

                      <p className="text-sm font-semibold text-green-600">
                        {ev.available ?? 100} tickets
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 bg-slate-900 group-hover:bg-amber-400 text-white group-hover:text-slate-900 text-center py-3 rounded-xl font-bold transition">
                    View Event →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* NO EVENTS FOUND */
          <div className="bg-white rounded-2xl border border-slate-200 text-center py-16 px-6">
            <div className="text-5xl mb-4">🎟️</div>

            <h2 className="text-2xl font-bold text-slate-900">
              No Events Found
            </h2>

            <p className="text-slate-500 mt-3">
              We couldn't find events matching your search. Try another search
              or category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("");
              }}
              className="mt-6 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-6 py-3 rounded-xl transition"
            >
              Show All Events
            </button>
          </div>
        )}
      </main>

      {/* BOTTOM CALL TO ACTION */}
      <section className="bg-slate-900 py-14 px-6 mt-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-amber-400 font-bold uppercase tracking-wider text-sm mb-3">
            HAVE AN EVENT?
          </p>

          <h2 className="text-3xl md:text-4xl text-white font-extrabold mb-4">
            Bring People Together with GateTix
          </h2>

          <p className="text-slate-300 mb-7">
            Create your event and let people discover an experience worth
            attending.
          </p>

          <Link
            to="/organiser"
            className="inline-block bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-8 py-4 rounded-xl transition"
          >
            Create an Event →
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-6 px-6 text-center text-sm">
        © 2026 GateTix. All rights reserved.
      </footer>
    </div>
  );
}
