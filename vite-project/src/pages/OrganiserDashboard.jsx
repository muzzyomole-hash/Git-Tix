import { useState, useEffect } from "react";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";

// Demo pictures for different event categories
const demoImages = {
  concert: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=900",
  conference:
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900",
  sports: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900",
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
  imageUrl: "",
};

const inputStyle =
  "w-full bg-slate-50 border border-slate-200 p-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition";

const labelStyle = "block text-sm font-semibold text-slate-700 mb-2";

export default function OrganiserDashboard() {
  const [form, setForm] = useState(initialForm);
  const [code, setCode] = useState("");
  const [events, setEvents] = useState([]);
  const [sales, setSales] = useState([]);

  const { showToast } = useToast();
  const { user } = useAuth();

  // Load this organiser's events and ticket sales
  useEffect(() => {
    const loadDashboard = () => {
      try {
        const savedEvents = JSON.parse(
          localStorage.getItem("gatetix_events") || "[]",
        );

        const savedTickets = JSON.parse(
          localStorage.getItem("gatetix_tickets") || "[]",
        );

        const email = user?.email?.toLowerCase();

        const myEvents = Array.isArray(savedEvents)
          ? savedEvents.filter(
              (event) => event.organiser_email?.toLowerCase() === email,
            )
          : [];

        const mySales = Array.isArray(savedTickets)
          ? savedTickets.filter(
              (ticket) =>
                ticket.organiser_email?.toLowerCase() === email &&
                ticket.status === "paid",
            )
          : [];

        setEvents(myEvents);
        setSales(mySales);
      } catch (error) {
        console.error("Error loading dashboard:", error);
        setEvents([]);
        setSales([]);
        showToast("Unable to load dashboard data.", "error");
      }
    };

    if (user?.email) {
      loadDashboard();
    }

    window.addEventListener("storage", loadDashboard);
    window.addEventListener("gatetix-data-updated", loadDashboard);

    return () => {
      window.removeEventListener("storage", loadDashboard);
      window.removeEventListener("gatetix-data-updated", loadDashboard);
    };
  }, [user?.email, showToast]);

  // Upload custom event image
  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showToast("Please select a valid image file.", "error");
      e.target.value = "";
      return;
    }

    if (file.size > 1024 * 1024) {
      showToast("Please choose an image smaller than 1MB.", "error");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      if (reader.result) {
        setForm((previousForm) => ({
          ...previousForm,
          imageUrl: reader.result,
        }));

        showToast("Event image uploaded successfully!", "success");
      }
    };

    reader.onerror = () => {
      showToast("Could not read this image. Please try again.", "error");
    };

    reader.readAsDataURL(file);
    e.target.value = "";
  };

  // Remove uploaded image
  const removeImage = () => {
    setForm((previousForm) => ({
      ...previousForm,
      imageUrl: "",
    }));

    showToast("Custom picture removed.", "info");
  };

  // Create event
  const createEvent = (e) => {
    e.preventDefault();

    if (!user?.email) {
      showToast("Please log in before creating an event.", "error");
      return;
    }

    const regularPrice = Number(form.regularPrice);
    const regularQuantity = Number(form.regularQuantity);
    const vipPrice = Number(form.vipPrice);
    const vipQuantity = Number(form.vipQuantity);

    if (
      !Number.isFinite(regularPrice) ||
      !Number.isInteger(regularQuantity) ||
      !Number.isFinite(vipPrice) ||
      !Number.isInteger(vipQuantity) ||
      regularPrice <= 0 ||
      regularQuantity <= 0 ||
      vipPrice <= 0 ||
      vipQuantity <= 0
    ) {
      showToast("Please enter valid ticket prices and quantities.", "error");
      return;
    }

    try {
      const savedEvents = JSON.parse(
        localStorage.getItem("gatetix_events") || "[]",
      );

      if (!Array.isArray(savedEvents)) {
        throw new Error("Invalid saved events data.");
      }

      const eventId = Date.now().toString();
      const totalTickets = regularQuantity + vipQuantity;

      const newEvent = {
        id: eventId,
        title: form.title.trim(),
        venue: form.venue.trim(),
        start_time: form.start_time,
        category: form.category,
        description: form.description.trim(),

        // Save the organiser's email with the event
        organiser_email: user.email,

        min_price: regularPrice,
        available: totalTickets,
        sold: 0,

        image_url:
          form.imageUrl ||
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
      };

      const updatedEvents = [...savedEvents, newEvent];

      localStorage.setItem("gatetix_events", JSON.stringify(updatedEvents));

      setEvents((previous) => [...previous, newEvent]);
      setForm({ ...initialForm });

      window.dispatchEvent(new Event("gatetix-data-updated"));

      showToast("Event created successfully!", "success");
    } catch (error) {
      console.error("Event creation error:", error);
      showToast(
        "Unable to create event. Your browser storage may be full.",
        "error",
      );
    }
  };

  // Check in attendee
  const checkIn = () => {
    if (!code.trim()) {
      showToast("Please enter a ticket code.", "error");
      return;
    }

    try {
      const tickets = JSON.parse(
        localStorage.getItem("gatetix_tickets") || "[]",
      );

      if (!Array.isArray(tickets)) {
        throw new Error("Invalid ticket data.");
      }

      const ticketIndex = tickets.findIndex(
        (ticket) =>
          (ticket.ticket_code || ticket.code)?.toLowerCase() ===
            code.trim().toLowerCase() &&
          ticket.organiser_email?.toLowerCase() === user?.email?.toLowerCase(),
      );

      if (ticketIndex === -1) {
        showToast("Ticket not found for one of your events.", "error");
        return;
      }

      const ticket = tickets[ticketIndex];

      if (ticket.status !== "paid") {
        showToast("This ticket is not valid for check-in.", "error");
        return;
      }

      if (ticket.checked_in) {
        showToast("This ticket has already been used.", "error");
        return;
      }

      tickets[ticketIndex] = {
        ...ticket,
        checked_in: true,
        checked_in_at: new Date().toISOString(),
      };

      localStorage.setItem("gatetix_tickets", JSON.stringify(tickets));

      setCode("");
      setSales((previous) =>
        previous.map((item) =>
          item.id === ticket.id ? { ...item, checked_in: true } : item,
        ),
      );

      window.dispatchEvent(new Event("gatetix-data-updated"));

      showToast(`Success! ${ticket.event_title} ticket checked in.`, "success");
    } catch (error) {
      console.error("Check-in error:", error);
      showToast("Unable to verify ticket. Please try again.", "error");
    }
  };

  // Dashboard calculations
  const totalTickets = events.reduce(
    (total, event) => total + (Number(event.available) || 0),
    0,
  );

  const totalTicketsSold = sales.reduce(
    (total, ticket) => total + Number(ticket.quantity || 1),
    0,
  );

  const totalRevenue = sales.reduce(
    (total, ticket) =>
      total +
      Number(
        ticket.total_amount ??
          ticket.total ??
          Number(ticket.price || 0) * Number(ticket.quantity || 1),
      ),
    0,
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
            Create events, manage ticket sales and verify attendees with
            GateTix.
          </p>

          <p className="text-sm text-amber-400 mt-3">
            Logged in as: {user?.email}
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-5 md:px-6 py-12">
        {/* DASHBOARD STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500 font-medium">Events Created</p>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              {events.length}
            </h2>
            <p className="text-xs text-slate-400 mt-2">Your saved events</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500 font-medium">
              Tickets Available
            </p>
            <h2 className="text-3xl font-extrabold text-amber-500 mt-2">
              {totalTickets.toLocaleString()}
            </h2>
            <p className="text-xs text-slate-400 mt-2">Across your events</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500 font-medium">Tickets Sold</p>
            <h2 className="text-3xl font-extrabold text-green-600 mt-2">
              {totalTicketsSold.toLocaleString()}
            </h2>
            <p className="text-xs text-slate-400 mt-2">
              Successfully paid tickets
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500 font-medium">Total Revenue</p>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              ₦{totalRevenue.toLocaleString()}
            </h2>
            <p className="text-xs text-slate-400 mt-2">
              From your ticket sales
            </p>
          </div>
        </div>

        {/* TICKET SALES */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 md:p-8 mb-10">
          <div className="mb-7">
            <p className="text-amber-600 text-xs font-bold uppercase tracking-wider mb-2">
              SALES REPORT
            </p>

            <h2 className="text-2xl font-extrabold text-slate-900">
              Ticket Sales
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              See the tickets customers have purchased for your events.
            </p>
          </div>

          {sales.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
              <div className="text-5xl mb-4">🎟️</div>
              <h3 className="text-xl font-bold text-slate-900">
                No Ticket Sales Yet
              </h3>
              <p className="text-sm text-slate-500 mt-2">
                When customers purchase your tickets, their sales will appear
                here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 text-sm">
                    <th className="p-4">Event</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Ticket</th>
                    <th className="p-4">Quantity</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {sales
                    .slice()
                    .sort(
                      (a, b) =>
                        new Date(b.purchase_date || b.created_at) -
                        new Date(a.purchase_date || a.created_at),
                    )
                    .map((sale) => (
                      <tr
                        key={sale.id}
                        className="border-t border-slate-100 text-sm"
                      >
                        <td className="p-4 font-semibold text-slate-900">
                          {sale.event_title}
                        </td>

                        <td className="p-4 text-slate-600">
                          {sale.user_email || "Guest"}
                        </td>

                        <td className="p-4 text-slate-600">{sale.tier}</td>

                        <td className="p-4 text-slate-600">
                          {sale.quantity || 1}
                        </td>

                        <td className="p-4 font-bold text-slate-900">
                          ₦
                          {Number(
                            sale.total_amount ??
                              sale.total ??
                              Number(sale.price || 0) *
                                Number(sale.quantity || 1),
                          ).toLocaleString()}
                        </td>

                        <td className="p-4 text-slate-500">
                          {sale.purchase_date || sale.created_at
                            ? new Date(
                                sale.purchase_date || sale.created_at,
                              ).toLocaleDateString()
                            : "N/A"}
                        </td>

                        <td className="p-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold ${
                              sale.checked_in
                                ? "bg-blue-100 text-blue-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {sale.checked_in ? "Checked In" : "Paid"}
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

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

          <form onSubmit={createEvent} className="p-5 md:p-8 space-y-7">
            {/* EVENT INFORMATION */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-5">
                Event Information
              </h3>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className={labelStyle}>Event Title</label>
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

                <div>
                  <label className={labelStyle}>Event Location</label>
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

                <div>
                  <label className={labelStyle}>Event Date and Time</label>
                  <input
                    type="datetime-local"
                    value={form.start_time}
                    onChange={(e) =>
                      setForm({ ...form, start_time: e.target.value })
                    }
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className={labelStyle}>Event Category</label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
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

            {/* EVENT IMAGE */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">
                Event Picture
              </h3>

              <p className="text-sm text-slate-500 mb-4">
                Upload your own event picture or use the default category image.
              </p>

              <label className="inline-block mb-5">
                <span className="inline-block bg-slate-900 hover:bg-amber-400 text-white hover:text-slate-900 px-6 py-3 rounded-xl font-bold cursor-pointer transition">
                  📷 Choose Event Picture
                </span>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>

              <p className="text-xs text-slate-400 mb-4">
                JPG, PNG or other image formats. Maximum size: 1MB.
              </p>

              <div className="rounded-2xl overflow-hidden border border-slate-200">
                <img
                  src={form.imageUrl || demoImages[form.category]}
                  alt="Event preview"
                  className="w-full h-52 md:h-64 object-cover"
                />

                <div className="bg-slate-50 p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-700">
                      {form.imageUrl
                        ? "Your uploaded picture"
                        : "Default event picture"}
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      This picture will appear on your event.
                    </p>
                  </div>

                  {form.imageUrl && (
                    <button
                      type="button"
                      onClick={removeImage}
                      className="text-red-600 hover:text-red-700 text-sm font-bold"
                    >
                      Remove Picture
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* TICKET SETTINGS */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Ticket Settings
              </h3>

              <div className="grid md:grid-cols-2 gap-5">
                {/* REGULAR */}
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
                    <label className={labelStyle}>Ticket Price (₦)</label>
                    <input
                      type="number"
                      min="1"
                      value={form.regularPrice}
                      onChange={(e) =>
                        setForm({ ...form, regularPrice: e.target.value })
                      }
                      className={inputStyle}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>Number of Tickets</label>
                    <input
                      type="number"
                      min="1"
                      step="1"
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

                {/* VIP */}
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
                    <label className={labelStyle}>Ticket Price (₦)</label>
                    <input
                      type="number"
                      min="1"
                      value={form.vipPrice}
                      onChange={(e) =>
                        setForm({ ...form, vipPrice: e.target.value })
                      }
                      className={inputStyle}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>Number of Tickets</label>
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={form.vipQuantity}
                      onChange={(e) =>
                        setForm({ ...form, vipQuantity: e.target.value })
                      }
                      className={inputStyle}
                      required
                    />
                  </div>
                </div>
              </div>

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
              <label className={labelStyle}>Event Description</label>
              <textarea
                placeholder="Describe your event and what attendees can expect..."
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className={inputStyle}
                rows="5"
                required
              />
            </div>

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
              <div className="text-5xl mb-4">🎪</div>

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
                      <p>📅 {new Date(event.start_time).toLocaleString()}</p>
                    </div>

                    <div className="border-t border-slate-200 pt-4">
                      <h4 className="font-bold text-slate-900 mb-3">
                        Ticket Prices
                      </h4>

                      {event.tiers?.map((tier) => (
                        <div
                          key={tier.id || tier.name}
                          className="flex justify-between items-center text-sm mb-2"
                        >
                          <span className="text-slate-500">{tier.name}</span>

                          <span className="font-bold text-slate-900">
                            ₦{Number(tier.price).toLocaleString()}
                          </span>
                        </div>
                      ))}

                      <div className="bg-slate-50 rounded-xl p-3 mt-3 flex justify-between items-center">
                        <span className="text-sm text-slate-600">
                          Tickets remaining
                        </span>

                        <span className="font-extrabold text-slate-900">
                          {event.available}
                        </span>
                      </div>

                      <div className="bg-green-50 rounded-xl p-3 mt-2 flex justify-between items-center">
                        <span className="text-sm text-green-700">
                          Tickets sold
                        </span>

                        <span className="font-extrabold text-green-700">
                          {sales
                            .filter(
                              (sale) =>
                                String(sale.event_id) === String(event.id),
                            )
                            .reduce(
                              (total, sale) =>
                                total + Number(sale.quantity || 1),
                              0,
                            )}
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

            <h2 className="text-2xl font-extrabold">Gate Check-in</h2>

            <p className="text-slate-300 text-sm mt-2">
              Verify attendee tickets before allowing entry.
            </p>
          </div>

          <div className="p-6 md:p-8">
            <div className="max-w-2xl">
              <label className={labelStyle}>Enter or Scan Ticket Code</label>

              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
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
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
