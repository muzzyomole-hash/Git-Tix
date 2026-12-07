import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

// Sample events
const sampleEvents = [
  {
    id: "1",
    title: "Lagos Music Festival",
    venue: "Eko Convention Centre, Lagos",
    start_time: "2027-01-15T18:00:00",
    description:
      "Join us for an amazing night of music, entertainment and live performances.",
    tiers: [
      { id: "101", name: "Regular", price: 5000, quantity: 100, sold: 20 },
      { id: "102", name: "VIP", price: 15000, quantity: 50, sold: 10 },
      { id: "103", name: "VVIP", price: 30000, quantity: 20, sold: 5 },
    ],
  },
  {
    id: "2",
    title: "Tech Innovation Conference",
    venue: "Landmark Centre, Lagos",
    start_time: "2027-02-20T10:00:00",
    description: "Discover new technologies and connect with innovative minds.",
    tiers: [
      { id: "201", name: "Regular", price: 10000, quantity: 100, sold: 15 },
      { id: "202", name: "VIP", price: 25000, quantity: 30, sold: 5 },
    ],
  },
  {
    id: "3",
    title: "Football Championship",
    venue: "National Stadium, Lagos",
    start_time: "2027-03-10T16:00:00",
    description:
      "Experience an exciting football championship with amazing teams.",
    tiers: [
      { id: "301", name: "Regular", price: 3000, quantity: 200, sold: 50 },
      { id: "302", name: "VIP", price: 8000, quantity: 50, sold: 10 },
    ],
  },
  {
    id: "4",
    title: "Web Development Workshop",
    venue: "Lagos, Nigeria",
    start_time: "2027-04-10T10:00:00",
    description: "Learn modern web development skills.",
    tiers: [
      { id: "401", name: "Regular", price: 5000, quantity: 100, sold: 0 },
      { id: "402", name: "VIP", price: 10000, quantity: 30, sold: 0 },
    ],
  },
  {
    id: "5",
    title: "Afrobeats Live Concert",
    venue: "Lagos, Nigeria",
    start_time: "2027-05-15T18:00:00",
    description: "Enjoy an unforgettable Afrobeats music experience.",
    tiers: [
      { id: "501", name: "Regular", price: 7000, quantity: 150, sold: 0 },
      { id: "502", name: "VIP", price: 20000, quantity: 50, sold: 0 },
    ],
  },
  {
    id: "6",
    title: "Business Leadership Summit",
    venue: "Lagos, Nigeria",
    start_time: "2027-06-20T09:00:00",
    description: "Connect with business leaders and entrepreneurs.",
    tiers: [
      { id: "601", name: "Regular", price: 10000, quantity: 100, sold: 0 },
      { id: "602", name: "VIP", price: 25000, quantity: 40, sold: 0 },
    ],
  },
];

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [event, setEvent] = useState(null);
  const [tier, setTier] = useState("");
  const [qty, setQty] = useState(1);
  const [order, setOrder] = useState(null);
  const [timeLeft, setTimeLeft] = useState(600);

  // Load events
  useEffect(() => {
    try {
      const savedEvents =
        JSON.parse(localStorage.getItem("gatetix_events")) || [];

      const allEvents = [...sampleEvents, ...savedEvents];

      const foundEvent = allEvents.find(
        (item) => String(item.id) === String(id),
      );

      if (foundEvent) {
        const soldTickets =
          JSON.parse(localStorage.getItem("gatetix_tickets")) || [];

        const updatedTiers = (foundEvent.tiers || []).map((t) => {
          const ticketsSold = soldTickets
            .filter(
              (ticket) =>
                String(ticket.event_id) === String(foundEvent.id) &&
                ticket.tier === t.name &&
                ticket.status === "paid",
            )
            .reduce((total, ticket) => total + Number(ticket.quantity || 0), 0);

          return {
            ...t,
            sold: Math.max(Number(t.sold || 0), ticketsSold),
          };
        });

        setEvent({
          ...foundEvent,
          tiers: updatedTiers,
        });
      } else {
        setEvent(null);
      }
    } catch (error) {
      console.error("Error loading event:", error);
      showToast("Unable to load event details.", "error");
      setEvent(null);
    }
  }, [id, showToast]);

  // Reservation countdown
  useEffect(() => {
    if (!order) return;

    const timer = setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [order]);

  // Handle expired reservation
  useEffect(() => {
    if (order && timeLeft === 0) {
      setOrder(null);
      showToast("Reservation expired. Please reserve again.", "error");
    }
  }, [timeLeft, order, showToast]);

  // Reserve tickets
  const reserve = () => {
    if (!user) {
      showToast("Please log in to reserve tickets.", "info");
      navigate("/login");
      return;
    }

    if (!tier) {
      showToast("Please select a ticket type.", "error");
      return;
    }

    if (!Number.isInteger(Number(qty)) || Number(qty) < 1 || Number(qty) > 10) {
      showToast("You can reserve between 1 and 10 tickets.", "error");
      return;
    }

    const selectedTier = event.tiers?.find(
      (item) => String(item.id) === String(tier),
    );

    if (!selectedTier) {
      showToast("Ticket type not found.", "error");
      return;
    }

    const tickets = JSON.parse(localStorage.getItem("gatetix_tickets")) || [];

    const ticketsSold = tickets
      .filter(
        (ticket) =>
          String(ticket.event_id) === String(event.id) &&
          ticket.tier === selectedTier.name &&
          ticket.status === "paid",
      )
      .reduce((total, ticket) => total + Number(ticket.quantity || 0), 0);

    const sold = Math.max(Number(selectedTier.sold || 0), ticketsSold);

    const available = Number(selectedTier.quantity) - sold;

    if (available <= 0) {
      showToast("Sorry, this ticket type is sold out.", "error");
      return;
    }

    if (Number(qty) > available) {
      showToast(`Only ${available} tickets are available.`, "error");
      return;
    }

    const newOrder = {
      id: Date.now(),
      event_id: event.id,
      event_title: event.title,
      tier: selectedTier.name,
      quantity: Number(qty),
      total_amount: Number(selectedTier.price) * Number(qty),
      status: "pending",
      created_at: new Date().toISOString(),
    };

    setOrder(newOrder);
    setTimeLeft(600);

    showToast(
      "Tickets reserved successfully! Complete your payment.",
      "success",
    );
  };

  // Complete payment and record ticket sale
  const pay = () => {
    if (!order) return;

    const tickets = JSON.parse(localStorage.getItem("gatetix_tickets")) || [];

    const selectedTier = event.tiers.find((t) => t.name === order.tier);

    if (!selectedTier) {
      showToast("Ticket type not found.", "error");
      return;
    }

    const ticketsSold = tickets
      .filter(
        (ticket) =>
          String(ticket.event_id) === String(event.id) &&
          ticket.tier === order.tier &&
          ticket.status === "paid",
      )
      .reduce((total, ticket) => total + Number(ticket.quantity || 0), 0);

    const sold = Math.max(Number(selectedTier.sold || 0), ticketsSold);

    const available = Number(selectedTier.quantity) - sold;

    if (order.quantity > available) {
      showToast(
        "Sorry, there are no longer enough tickets available.",
        "error",
      );
      setOrder(null);
      return;
    }

    const purchaseDate = new Date().toISOString();

    // Create ticket sale record
    const newTicket = {
      id: Date.now(),
      order_id: order.id,

      event_id: event.id,
      event_title: event.title,

      // Organiser who created this event
      organiser_email: event.organiser_email || "",

      // Customer who bought the ticket
      user_email: user?.email || "",

      tier: order.tier,
      quantity: Number(order.quantity),

      price: Number(selectedTier.price),
      total_amount: Number(selectedTier.price) * Number(order.quantity),

      purchase_date: purchaseDate,
      created_at: purchaseDate,

      status: "paid",
      checked_in: false,

      ticket_code:
        "GTX-" + Math.random().toString(36).substring(2, 10).toUpperCase(),
    };

    // Save ticket sale
    tickets.push(newTicket);

    localStorage.setItem("gatetix_tickets", JSON.stringify(tickets));

    // Update event ticket sales
    const savedEvents =
      JSON.parse(localStorage.getItem("gatetix_events")) || [];

    const updatedEvents = savedEvents.map((savedEvent) => {
      if (String(savedEvent.id) !== String(event.id)) {
        return savedEvent;
      }

      return {
        ...savedEvent,
        sold: Number(savedEvent.sold || 0) + Number(order.quantity),
        available: Math.max(
          0,
          Number(savedEvent.available || 0) - Number(order.quantity),
        ),
        tiers: (savedEvent.tiers || []).map((savedTier) =>
          savedTier.name === order.tier
            ? {
                ...savedTier,
                sold: Number(savedTier.sold || 0) + Number(order.quantity),
              }
            : savedTier,
        ),
      };
    });

    localStorage.setItem("gatetix_events", JSON.stringify(updatedEvents));

    // Update displayed event
    setEvent((previous) => ({
      ...previous,
      tiers: previous.tiers.map((t) =>
        t.name === order.tier
          ? {
              ...t,
              sold: Number(t.sold || 0) + Number(order.quantity),
            }
          : t,
      ),
    }));

    // Notify dashboard and other components
    window.dispatchEvent(new Event("gatetix-data-updated"));

    showToast("Payment successful! Your ticket has been created.", "success");

    setOrder(null);
    navigate("/my-tickets");
  };

  // Event not found
  if (!event) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
        <div className="bg-white max-w-md w-full p-8 rounded-2xl shadow-sm text-center">
          <div className="text-5xl mb-4">🎟️</div>

          <h2 className="text-2xl font-bold text-slate-900">Event Not Found</h2>

          <p className="text-slate-500 mt-3">
            This event may have been removed or its ID is incorrect.
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-6 bg-amber-400 hover:bg-amber-500 text-slate-900 px-6 py-3 rounded-xl font-bold transition"
          >
            Back to Events
          </button>
        </div>
      </div>
    );
  }

  const totalAvailable = event.tiers.reduce(
    (total, t) => total + Math.max(0, Number(t.quantity) - Number(t.sold || 0)),
    0,
  );

  const selectedTier = event.tiers.find((t) => String(t.id) === String(tier));

  const orderMinutes = Math.floor(timeLeft / 60);
  const orderSeconds = String(timeLeft % 60).padStart(2, "0");

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* TOP NAVIGATION */}
        <button
          onClick={() => navigate("/")}
          className="text-slate-600 hover:text-amber-600 font-semibold mb-6 flex items-center gap-2 transition"
        >
          ← Back to Events
        </button>

        {/* EVENT BANNER */}
        <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-lg mb-8">
          {event.image_url ? (
            <img
              src={event.image_url}
              alt={event.title}
              className="w-full h-64 md:h-96 object-cover"
            />
          ) : (
            <div className="h-64 md:h-96 bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center">
              <span className="text-7xl">🎟️</span>
            </div>
          )}

          <div className="p-6 md:p-9 text-white">
            <span className="inline-block bg-amber-400 text-slate-900 text-xs font-bold px-3 py-1 rounded-full mb-4">
              FEATURED EVENT
            </span>

            <h1 className="text-3xl md:text-4xl font-extrabold mb-4">
              {event.title}
            </h1>

            <div className="grid sm:grid-cols-2 gap-4 text-slate-300">
              <p>
                📍 <span className="font-semibold text-white">Location:</span>{" "}
                {event.venue}
              </p>

              <p>
                📅 <span className="font-semibold text-white">Date:</span>{" "}
                {new Date(event.start_time).toLocaleString()}
              </p>

              <p>
                🎟️ <span className="font-semibold text-white">Available:</span>{" "}
                {totalAvailable} tickets
              </p>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* EVENT DETAILS AND TICKETS */}
          <div className="lg:col-span-2 space-y-8">
            {/* ABOUT EVENT */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                About This Event
              </h2>

              <p className="text-slate-600 leading-relaxed">
                {event.description}
              </p>
            </div>

            {/* TICKET OPTIONS */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Available Tickets
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    Choose the ticket that suits you.
                  </p>
                </div>

                <span className="bg-amber-100 text-amber-700 px-3 py-2 rounded-lg text-sm font-bold">
                  {event.tiers.length} Types
                </span>
              </div>

              <div className="space-y-4">
                {event.tiers.map((t) => {
                  const remaining = Math.max(
                    0,
                    Number(t.quantity) - Number(t.sold || 0),
                  );

                  const isSelected = String(t.id) === String(tier);

                  return (
                    <button
                      type="button"
                      key={t.id || t.name}
                      disabled={remaining <= 0}
                      onClick={() => setTier(String(t.id))}
                      className={`w-full text-left p-5 rounded-xl border-2 transition ${
                        isSelected
                          ? "border-amber-400 bg-amber-50"
                          : "border-slate-200 hover:border-amber-300 bg-white"
                      } ${
                        remaining <= 0 ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-lg text-slate-900">
                              {t.name}
                            </span>

                            {isSelected && (
                              <span className="bg-amber-400 text-slate-900 text-xs font-bold px-2 py-1 rounded-full">
                                SELECTED
                              </span>
                            )}
                          </div>

                          <p className="text-sm text-slate-500 mt-2">
                            {remaining > 0
                              ? `${remaining} tickets remaining`
                              : "Sold out"}
                          </p>
                        </div>

                        <div className="sm:text-right">
                          <p className="text-2xl font-extrabold text-slate-900">
                            ₦{Number(t.price).toLocaleString()}
                          </p>

                          <p className="text-xs text-slate-400">Per ticket</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* BOOKING PANEL */}
          <div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 sticky top-6">
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                Book Your Tickets
              </h2>

              <p className="text-sm text-slate-500 mb-6">
                Secure your place at this event.
              </p>

              {!order ? (
                <div className="space-y-5">
                  {/* SELECTED TICKET */}
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-xs text-slate-500 uppercase font-semibold mb-2">
                      Selected Ticket
                    </p>

                    <p className="font-bold text-slate-900">
                      {selectedTier ? selectedTier.name : "No ticket selected"}
                    </p>

                    <p className="text-amber-600 font-extrabold text-xl mt-2">
                      {selectedTier
                        ? `₦${Number(selectedTier.price).toLocaleString()}`
                        : "₦0"}
                    </p>
                  </div>

                  {/* QUANTITY */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Number of Tickets
                    </label>

                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={qty}
                      onChange={(e) => setQty(Number(e.target.value))}
                      className="w-full border border-slate-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />

                    <p className="text-xs text-slate-400 mt-2">
                      Maximum of 10 tickets per reservation.
                    </p>
                  </div>

                  {/* TOTAL */}
                  <div className="border-t border-slate-200 pt-4">
                    <div className="flex justify-between text-slate-600 mb-2">
                      <span>Quantity</span>
                      <span>{qty}</span>
                    </div>

                    <div className="flex justify-between font-bold text-lg text-slate-900">
                      <span>Total</span>

                      <span>
                        ₦
                        {selectedTier
                          ? (
                              Number(selectedTier.price) * Number(qty)
                            ).toLocaleString()
                          : "0"}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={reserve}
                    className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold py-4 rounded-xl transition shadow-sm"
                  >
                    Reserve Tickets →
                  </button>

                  <p className="text-center text-xs text-slate-400">
                    You will have 10 minutes to complete your reservation.
                  </p>
                </div>
              ) : (
                /* ORDER SUMMARY */
                <div className="space-y-5">
                  <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl">
                    <p className="text-red-600 font-bold text-sm">
                      Reservation expires in
                    </p>

                    <p className="text-3xl font-extrabold text-slate-900 mt-1">
                      {orderMinutes}:{orderSeconds}
                    </p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Order ID</span>
                      <span className="font-semibold">{order.id}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">Ticket Type</span>
                      <span className="font-semibold">{order.tier}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">Quantity</span>
                      <span className="font-semibold">{order.quantity}</span>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 pt-4">
                    <p className="text-slate-500 text-sm">Total Amount</p>

                    <p className="text-2xl font-extrabold text-slate-900 mt-1">
                      ₦{order.total_amount.toLocaleString()}
                    </p>
                  </div>

                  <button
                    onClick={pay}
                    className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold py-3 rounded-xl transition"
                  >
                    Complete Payment
                  </button>

                  <button
                    onClick={() => {
                      setOrder(null);
                      showToast("Reservation cancelled.", "info");
                    }}
                    className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 rounded-xl transition"
                  >
                    Cancel Reservation
                  </button>

                  <p className="text-xs text-center text-slate-400">
                    Demo only — no real payment will be processed.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
