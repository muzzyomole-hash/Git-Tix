
import { useState, useEffect } from "react";

// Demo pictures for different event categories
const demoImages = {
  concert:
    "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=900",
  conference:
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900",
  sports:
    "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900",
  workshop:
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
};

const initialForm = {
  title: "",
  venue: "",
  start_time: "",
  category: "concert",
  description: "",
  regularPrice: "5000",
  regularQuantity: "100",
  vipPrice: "15000",
  vipQuantity: "50",
};

const inputStyle =
  "w-full bg-slate-50 border border-slate-200 p-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition";

const labelStyle =
  "block text-sm font-semibold text-slate-700 mb-2";

export default function OrganiserDashboard() {
  const [form, setForm] = useState(initialForm);
  const [code, setCode] = useState("");
  const [result, setResult] = useState("");
  const [resultType, setResultType] = useState("");
  const [events, setEvents] = useState([]);

  // Load saved events
  useEffect(() => {
    const loadEvents = () => {
      try {
        const savedEvents =
          JSON.parse(localStorage.getItem("gatetix_events")) || [];

        setEvents(savedEvents);
      } catch (error) {
        console.error("Error loading events:", error);
        setEvents([]);
      }
    };

    loadEvents();

    window.addEventListener("storage", loadEvents);

    return () => {
      window.removeEventListener("storage", loadEvents);
    };
  }, []);

  // Create event
  const createEvent = (e) => {
    e.preventDefault();

    const regularPrice = Number(form.regularPrice);
    const regularQuantity = Number(form.regularQuantity);
    const vipPrice = Number(form.vipPrice);
    const vipQuantity = Number(form.vipQuantity);

    if (
      regularPrice <= 0 ||
      regularQuantity <= 0 ||
      vipPrice <= 0 ||
      vipQuantity <= 0
    ) {
      alert("Please enter valid ticket prices and quantities.");
      return;
    }

    const eventId = Date.now().toString();
    const totalTickets = regularQuantity + vipQuantity;

    const newEvent = {
      title: form.title,
      venue: form.venue,
      start_time: form.start_time,
      category: form.category,
      description: form.description,
      id: eventId,
      min_price: regularPrice,
      available: totalTickets,
      image_url:
        demoImages[form.category] ||
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900",

      tiers: [
        {
          id: eventId + "-1",
          name: "Regular",
          price: regularPrice,
          quantity: regularQuantity,
          sold: 0,
        },
        {
          id: eventId + "-2",
          name: "VIP",
          price: vipPrice,
          quantity: vipQuantity,
          sold: 0,
        },
      ],

      sold: 0,
    };

    const updatedEvents = [...events, newEvent];

    localStorage.setItem(
      "gatetix_events",
      JSON.stringify(updatedEvents)
    );

    setEvents(updatedEvents);

    alert("Event created successfully!");

    setForm(initialForm);
  };

  // Check in attendee
  const checkIn = () => {
    if (!code.trim()) {
      setResult("Please enter a ticket code.");
      setResultType("error");
      return;
    }

    const tickets =
      JSON.parse(localStorage.getItem("gatetix_tickets")) || [];

    const ticketIndex = tickets.findIndex(
      (ticket) =>
        (ticket.ticket_code || ticket.code)?.toLowerCase() ===
        code.trim().toLowerCase()
    );

    if (ticketIndex === -1) {
      setResult("Invalid ticket code. Ticket not found.");
      setResultType("error");
      return;
    }

    const ticket = tickets[ticketIndex];

    if (ticket.status !== "paid") {
      setResult("This ticket is not valid for check-in.");
      setResultType("error");
      return;
    }

    if (ticket.checked_in) {
      setResult("This ticket has already been used.");
      setResultType("error");
      return;
    }

    tickets[ticketIndex] = {
      ...ticket,
      checked_in: true,
      checked_in_at: new Date().toISOString(),
    };

    localStorage.setItem(
      "gatetix_tickets",
      JSON.stringify(tickets)
    );

    setResult(
      `Success! ${ticket.event_title} ticket checked in.`
    );

    setResultType("success");
    setCode("");
  };

  const totalTickets = events.reduce(
    (total, event) => total + (Number(event.available) || 0),
    0
  );

  return (
    <div className="min-h-screen bg-slate-100">

      {/* PAGE HEADER */}
      <section className="bg-slate-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">

          <span className="inline-block bg-amber-400 text-slate-900 text-xs font-bold px-4 py-2 rounded-full mb-4">
            ORGANISER PORTAL
          </span>

          <h1 className="text-3xl md:text-4xl font-extrabold">
            Organiser Dashboard
          </h1>

          <p className="text-slate-300 mt-3 max-w-2xl">
            Create events, manage your ticket options and
            verify attendees with GateTix.
          </p>

        </div>
      </section>

      <main className="max-w-7xl mx-auto px-5 md:px-6 py-12">

        {/* DASHBOARD STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500 font-medium">
              Events Created
            </p>

            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              {events.length}
            </h2>

            <p className="text-xs text-slate-400 mt-2">
              Your saved events
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500 font-medium">
              Total Tickets Available
            </p>

            <h2 className="text-3xl font-extrabold text-amber-500 mt-2">
              {totalTickets.toLocaleString()}
            </h2>

            <p className="text-xs text-slate-400 mt-2">
              Across your created events
            </p>
          </div>

        </div>

        {/* CREATE EVENT SECTION */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-10">

          <div className="bg-slate-900 text-white p-6 md:p-8">
            <p className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              START SOMETHING NEW
            </p>

            <h2 className="text-2xl md:text-3xl font-extrabold">
              Create an Event
            </h2>

            <p className="text-slate-300 text-sm mt-2">
              Fill in the details below to publish your event.
            </p>
          </div>

          <form
            onSubmit={createEvent}
            className="p-5 md:p-8 space-y-7"
          >

            {/* EVENT INFORMATION */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-5">
                Event Information
              </h3>

              <div className="grid md:grid-cols-2 gap-5">

                {/* EVENT TITLE */}
                <div>
                  <label className={labelStyle}>
                    Event Title
                  </label>

                  <input
                    type="text"
                    placeholder="Enter event title"
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    className={inputStyle}
                    required
                  />
                </div>

                {/* EVENT LOCATION */}
                <div>
                  <label className={labelStyle}>
                    Event Location
                  </label>

                  <input
                    type="text"
                    placeholder="Enter venue or address"
                    value={form.venue}
                    onChange={(e) =>
                      setForm({ ...form, venue: e.target.value })
                    }
                    className={inputStyle}
                    required
                  />
                </div>

                {/* EVENT DATE */}
                <div>
                  <label className={labelStyle}>
                    Event Date and Time
                  </label>

                  <input
                    type="datetime-local"
                    value={form.start_time}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        start_time: e.target.value,
                      })
                    }
                    className={inputStyle}
                    required
                  />
                </div>

                {/* EVENT CATEGORY */}
                <div>
                  <label className={labelStyle}>
                    Event Category
                  </label>

                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        category: e.target.value,
                      })
                    }
                    className={inputStyle}
                  >
                    <option value="concert">Concert</option>
                    <option value="conference">Conference</option>
                    <option value="sports">Sports</option>
                    <option value="workshop">Workshop</option>
                  </select>
                </div>

              </div>
            </div>

            {/* IMAGE PREVIEW */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">
                Event Image Preview
              </h3>

              <div className="rounded-2xl overflow-hidden border border-slate-200">
                <img
                  src={demoImages[form.category]}
                  alt={`${form.category} event preview`}
                  className="w-full h-52 md:h-64 object-cover"
                />

                <div className="bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-700 capitalize">
                    {form.category} event
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    This image will automatically be added to your event.
                  </p>
                </div>
              </div>
            </div>

            {/* TICKET SETTINGS */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Ticket Settings
              </h3>

              <div className="grid md:grid-cols-2 gap-5">

                {/* REGULAR TICKETS */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">

                  <div>
                    <span className="inline-block bg-slate-900 text-white text-xs font-bold px-3 py-1 rounded-full">
                      REGULAR
                    </span>

                    <h4 className="font-bold text-slate-900 mt-3">
                      Regular Tickets
                    </h4>
                  </div>

                  <div>
                    <label className={labelStyle}>
                      Ticket Price (₦)
                    </label>

                    <input
                      type="number"
                      min="1"
                      value={form.regularPrice}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          regularPrice: e.target.value,
                        })
                      }
                      className={inputStyle}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>
                      Number of Tickets
                    </label>

                    <input
                      type="number"
                      min="1"
                      value={form.regularQuantity}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          regularQuantity: e.target.value,
                        })
                      }
                      className={inputStyle}
                      required
                    />
                  </div>

                </div>

                {/* VIP TICKETS */}
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-4">

                  <div>
                    <span className="inline-block bg-amber-400 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
                      VIP
                    </span>

                    <h4 className="font-bold text-slate-900 mt-3">
                      VIP Tickets
                    </h4>
                  </div>

                  <div>
                    <label className={labelStyle}>
                      Ticket Price (₦)
                    </label>

                    <input
                      type="number"
                      min="1"
                      value={form.vipPrice}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          vipPrice: e.target.value,
                        })
                      }
                      className={inputStyle}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>
                      Number of Tickets
                    </label>

                    <input
                      type="number"
                      min="1"
                      value={form.vipQuantity}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          vipQuantity: e.target.value,
                        })
                      }
                      className={inputStyle}
                      required
                    />
                  </div>

                </div>

              </div>

              {/* TOTAL TICKETS */}
              <div className="bg-slate-900 text-white rounded-2xl p-5 mt-5 flex justify-between items-center">
                <div>
                  <p className="text-sm text-slate-300">
                    Total Tickets Available
                  </p>

                  <p className="text-xs text-slate-400 mt-1">
                    Regular + VIP tickets
                  </p>
                </div>

                <p className="text-3xl font-extrabold text-amber-400">
                  {(
                    (Number(form.regularQuantity) || 0) +
                    (Number(form.vipQuantity) || 0)
                  ).toLocaleString()}
                </p>
              </div>
            </div>

            {/* EVENT DESCRIPTION */}
            <div>
              <label className={labelStyle}>
                Event Description
              </label>

              <textarea
                placeholder="Describe your event and what attendees can expect..."
                value={form.description}
                onChange={(e) =>
                  setForm({
                    ...form,
                    description: e.target.value,
                  })
                }
                className={inputStyle}
                rows="5"
                required
              />
            </div>

            {/* CREATE BUTTON */}
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-amber-400 text-white hover:text-slate-900 py-4 rounded-xl font-bold transition duration-300 shadow-md"
            >
              Create Event →
            </button>

          </form>
        </section>

        {/* MY CREATED EVENTS */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 md:p-8 mb-10">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">

            <div>
              <p className="text-amber-600 text-xs font-bold uppercase tracking-wider mb-2">
                YOUR EVENTS
              </p>

              <h2 className="text-2xl font-extrabold text-slate-900">
                My Created Events
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Manage and view the events you've created.
              </p>
            </div>

            <span className="bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-bold">
              {events.length} Events
            </span>

          </div>

          {events.length === 0 ? (

            <div className="text-center py-14 bg-slate-50 rounded-2xl border border-dashed border-slate-300">

              <div className="text-5xl mb-4">
                🎪
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                No Events Created Yet
              </h3>

              <p className="text-slate-500 text-sm mt-2">
                Your created events will appear here.
              </p>

            </div>

          ) : (

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {events.map((event) => (

                <div
                  key={event.id}
                  className="border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg transition"
                >

                  {/* EVENT IMAGE */}
                  <img
                    src={
                      event.image_url ||
                      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600"
                    }
                    alt={event.title}
                    className="w-full h-52 object-cover"
                  />

                  <div className="p-5 space-y-4">

                    <div>
                      <span className="inline-block bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full capitalize">
                        {event.category}
                      </span>

                      <h3 className="font-extrabold text-xl text-slate-900 mt-3">
                        {event.title}
                      </h3>
                    </div>

                    <div className="space-y-2 text-sm text-slate-500">

                      <p>📍 {event.venue}</p>

                      <p>
                        📅 {new Date(event.start_time).toLocaleString()}
                      </p>

                    </div>

                    {/* TICKET PRICES */}
                    <div className="border-t border-slate-200 pt-4">

                      <h4 className="font-bold text-slate-900 mb-3">
                        Ticket Prices
                      </h4>

                      {event.tiers?.map((tier) => (

                        <div
                          key={tier.id || tier.name}
                          className="flex justify-between items-center text-sm mb-2"
                        >
                          <span className="text-slate-500">
                            {tier.name}
                          </span>

                          <span className="font-bold text-slate-900">
                            ₦{Number(tier.price).toLocaleString()}
                          </span>
                        </div>

                      ))}

                      <div className="bg-slate-50 rounded-xl p-3 mt-3 flex justify-between items-center">
                        <span className="text-sm text-slate-600">
                          Total tickets
                        </span>

                        <span className="font-extrabold text-slate-900">
                          {event.available}
                        </span>
                      </div>

                    </div>

                    <p className="text-sm text-slate-500 leading-relaxed">
                      {event.description}
                    </p>

                  </div>

                  <div className="h-1.5 bg-amber-400" />

                </div>

              ))}

            </div>

          )}

        </section>

        {/* GATE CHECK-IN */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

          <div className="bg-slate-900 text-white p-6 md:p-8">

            <p className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              EVENT ENTRY
            </p>

            <h2 className="text-2xl font-extrabold">
              Gate Check-in
            </h2>

            <p className="text-slate-300 text-sm mt-2">
              Verify attendee tickets before allowing entry.
            </p>

          </div>

          <div className="p-6 md:p-8">

            <div className="max-w-2xl">

              <label className={labelStyle}>
                Enter or Scan Ticket Code
              </label>

              <input
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setResult("");
                  setResultType("");
                }}
                placeholder="Example: GTX-123456"
                className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl font-mono focus:outline-none focus:ring-2 focus:ring-amber-400"
              />

              <button
                type="button"
                onClick={checkIn}
                className="w-full sm:w-auto mt-4 bg-slate-900 hover:bg-amber-400 text-white hover:text-slate-900 px-8 py-3 rounded-xl font-bold transition"
              >
                Verify Ticket →
              </button>

              {result && (

                <div className={`mt-5 p-4 rounded-xl border text-sm font-semibold ${
                  resultType === "success"
                    ? "bg-green-50 border-green-200 text-green-700"
                    : "bg-red-50 border-red-200 text-red-700"
                }`}>
                  {resultType === "success" ? "✓ " : "⚠ "}
                  {result}
                </div>

              )}

            </div>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-6 px-6 text-center text-sm">
        © 2026 GateTix. All rights reserved.
      </footer>

    </div>
  );
}
