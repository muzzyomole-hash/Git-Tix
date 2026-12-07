
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function MyTickets() {
  const [tickets, setTickets] = useState([]);
  const [refundTicketCode, setRefundTicketCode] = useState(null);

  const { user } = useAuth();
  const { showToast } = useToast();

  // Load tickets from localStorage
  useEffect(() => {
    const loadTickets = () => {
      try {
        const savedTickets =
          JSON.parse(localStorage.getItem("gatetix_tickets")) || [];

        const userTickets = savedTickets.filter(
          (ticket) => ticket.user_email === user?.email
        );

        setTickets(userTickets);
      } catch (error) {
        console.error("Error loading tickets:", error);
        setTickets([]);
      }
    };

    loadTickets();

    window.addEventListener("storage", loadTickets);

    return () => {
      window.removeEventListener("storage", loadTickets);
    };
  }, [user]);

  // Show refund confirmation
  const requestRefund = (ticketCode) => {
    setRefundTicketCode(ticketCode);
  };

  // Confirm refund
  const confirmRefund = () => {
    if (!refundTicketCode) return;

    try {
      const allTickets =
        JSON.parse(localStorage.getItem("gatetix_tickets")) || [];

      const updatedTickets = allTickets.map((ticket) =>
        (ticket.ticket_code || ticket.code) === refundTicketCode &&
        ticket.user_email === user?.email &&
        ticket.status === "paid"
          ? { ...ticket, status: "refund requested" }
          : ticket
      );

      localStorage.setItem(
        "gatetix_tickets",
        JSON.stringify(updatedTickets)
      );

      setTickets(
        updatedTickets.filter(
          (ticket) => ticket.user_email === user?.email
        )
      );

      setRefundTicketCode(null);

      showToast("Refund request submitted successfully!", "success");
    } catch (error) {
      console.error("Refund error:", error);
      showToast("Unable to submit refund request. Please try again.", "error");
    }
  };

  // Count paid tickets
  const paidTickets = tickets.filter(
    (ticket) => ticket.status === "paid"
  ).length;

  return (
    <div className="min-h-screen bg-slate-100">

      {/* PAGE HEADER */}
      <section className="bg-slate-900 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block bg-amber-400 text-slate-900 text-xs font-bold px-4 py-2 rounded-full mb-4">
            YOUR BOOKINGS
          </span>

          <h1 className="text-3xl md:text-4xl font-extrabold">
            My Tickets 🎟️
          </h1>

          <p className="text-slate-300 mt-3 max-w-xl">
            All your event tickets in one place. View your bookings
            and manage your purchased tickets.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="max-w-6xl mx-auto px-5 md:px-6 py-12">

        {/* TICKET SUMMARY */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500 font-medium">
              Total Tickets
            </p>

            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              {tickets.length}
            </h2>

            <p className="text-xs text-slate-400 mt-2">
              Your purchased bookings
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500 font-medium">
              Active Tickets
            </p>

            <h2 className="text-3xl font-extrabold text-amber-500 mt-2">
              {paidTickets}
            </h2>

            <p className="text-xs text-slate-400 mt-2">
              Tickets with paid status
            </p>
          </div>

        </div>

        {/* SECTION HEADING */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Your Bookings
            </h2>

            <p className="text-slate-500 text-sm mt-1">
              Here are the tickets linked to your account.
            </p>
          </div>

          <Link
            to="/"
            className="text-amber-600 font-bold text-sm hover:text-amber-700"
          >
            Explore More Events →
          </Link>
        </div>

        {/* NO TICKETS */}
        {tickets.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm text-center py-16 px-6">
            <div className="text-6xl mb-5">
              🎟️
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900">
              No Tickets Yet
            </h2>

            <p className="text-slate-500 mt-3 max-w-md mx-auto">
              You haven't purchased any tickets yet.
              Discover exciting events and book your next experience!
            </p>

            <Link
              to="/"
              className="inline-block mt-7 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-7 py-3 rounded-xl transition"
            >
              Explore Events →
            </Link>
          </div>
        ) : (

          /* TICKET CARDS */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {tickets.map((ticket, index) => {
              const ticketCode =
                ticket.ticket_code || ticket.code;

              return (
                <div
                  key={ticketCode || index}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition"
                >

                  {/* NAVY TICKET HEADER */}
                  <div className="bg-slate-900 text-white p-5 relative">
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <p className="text-amber-400 text-xs font-bold uppercase tracking-wider">
                          GATETIX EVENT PASS
                        </p>

                        <h3 className="text-xl font-extrabold mt-2">
                          {ticket.event_title}
                        </h3>
                      </div>

                      <span className="text-3xl">
                        🎟️
                      </span>
                    </div>
                  </div>

                  {/* TICKET DETAILS */}
                  <div className="p-5">
                    <div className="grid grid-cols-2 gap-5">

                      <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">
                          Ticket Type
                        </p>

                        <p className="font-bold text-slate-900 mt-1">
                          {ticket.tier}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">
                          Quantity
                        </p>

                        <p className="font-bold text-slate-900 mt-1">
                          {ticket.quantity}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">
                          Amount Paid
                        </p>

                        <p className="font-extrabold text-slate-900 mt-1">
                          ₦{Number(ticket.total_amount || 0).toLocaleString()}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">
                          Booking Status
                        </p>

                        <span
                          className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-bold capitalize ${
                            ticket.status === "paid"
                              ? "bg-green-100 text-green-700"
                              : ticket.status === "refund requested"
                              ? "bg-red-100 text-red-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {ticket.status}
                        </span>
                      </div>

                    </div>

                    {/* DIVIDER */}
                    <div className="border-t border-dashed border-slate-300 my-5" />

                    {/* TICKET CODE */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                      <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">
                          Ticket Code
                        </p>

                        <p className="font-mono text-lg font-bold tracking-widest text-slate-900 mt-1">
                          {ticketCode || "Not available"}
                        </p>
                      </div>

                      {ticket.status === "paid" && (
                        <button
                          onClick={() => requestRefund(ticketCode)}
                          className="border border-red-200 text-red-500 hover:bg-red-50 px-4 py-2 rounded-xl font-semibold text-sm transition"
                        >
                          Request Refund
                        </button>
                      )}

                    </div>
                  </div>

                  {/* BOTTOM ACCENT */}
                  <div className="h-1.5 bg-amber-400" />
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* REFUND CONFIRMATION MODAL */}
      {refundTicketCode && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-md rounded-2xl p-7 shadow-2xl">

            <div className="text-4xl text-center mb-4">
              ⚠️
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900 text-center">
              Confirm Refund Request
            </h2>

            <p className="text-slate-500 text-center mt-3">
              Are you sure you want to request a refund for this ticket?
            </p>

            <div className="flex gap-3 mt-7">
              <button
                onClick={() => setRefundTicketCode(null)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl transition"
              >
                Cancel
              </button>

              <button
                onClick={confirmRefund}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-xl transition"
              >
                Confirm Refund
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
