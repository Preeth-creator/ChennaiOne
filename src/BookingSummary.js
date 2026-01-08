import React, { useEffect, useState } from "react";
import "./BookingSummary.css";
import { useNavigate } from "react-router-dom";

const BookingSummary = () => {
  const navigate = useNavigate();

  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  const userId = 1; // replace later with logged-in user id

  /* ---------------- FETCH BOOKINGS ---------------- */
  useEffect(() => {
    fetch(`http://localhost:9096/api/payments/user/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setPayments(data);
        } else {
          setPayments([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setPayments([]);
        setLoading(false);
      });
  }, [userId]);

  /* ---------------- DELETE BOOKING ---------------- */
  const deleteBooking = (id) => {
    if (!window.confirm("Delete this booking?")) return;

    fetch(`http://localhost:9096/api/payments/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setPayments((prev) => prev.filter((p) => p.id !== id));
      })
      .catch((err) => console.error("Delete failed", err));
  };

  /* ---------------- CALCULATIONS ---------------- */
  const totalTickets = payments.length;
  const totalAmount = payments.reduce(
    (sum, p) => sum + (p.amount || 0),
    0
  );

  return (
    <div className="booking-summary">
      <h2>Booking Summary</h2>

      {/* SUMMARY */}
      <div className="summary-box">
        <div>
          <span>Total Tickets</span>
          <strong>{totalTickets}</strong>
        </div>
        <div>
          <span>Total Amount</span>
          <strong>₹{totalAmount}</strong>
        </div>
      </div>

      <h3>Recent Bookings</h3>

      {/* LOADING */}
      {loading && <p className="no-data">Loading bookings...</p>}

      {/* NO DATA */}
      {!loading && payments.length === 0 && (
        <p className="no-data">No bookings found</p>
      )}

      {/* BOOKINGS LIST */}
      {!loading && payments.length > 0 && (
        <div className="booking-list">
          {payments.map((p) => (
            <div className="booking-card" key={p.id}>
              <p>
                <strong>Transport:</strong> {p.transportType}
              </p>

             

              <p>
                <strong>Amount:</strong> ₹{p.amount}
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {p.createdAt
                  ? p.createdAt.replace("T", " ").slice(0, 19)
                  : "N/A"}
              </p>

              <button
                className="delete-btn"
                onClick={() => deleteBooking(p.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      {/* BOTTOM NAVBAR */}
      <div className="navbar-container">
        <div className="navbar-buttons">
          <button onClick={() => navigate("/")} className="nav-btn">
            <i className="fa-solid fa-arrow-right-arrow-left"></i>
            <br />
            Home
          </button>

          <button onClick={() => navigate("/passes")} className="nav-btn">
            <i className="fa-solid fa-shapes"></i>
            <br />
            Passes
          </button>

          <button onClick={() => navigate("/live")} className="nav-btn">
            <i className="fa-regular fa-circle-dot"></i>
            <br />
            Live
          </button>

          <button onClick={() => navigate("/ticket")} className="nav-btn">
            <i className="fa-solid fa-ticket-simple fa-rotate-90"></i>
            <br />
            Ticket
          </button>

          <button onClick={() => navigate("/profile")} className="nav-btn">
            <i className="fa-solid fa-user"></i>
            <br />
            Profile
          </button>

          <button onClick={() => navigate("/booking")} className="nav-btn">
            <i className="fa-solid fa-wifi"></i>
            <br />
            Booking
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;
