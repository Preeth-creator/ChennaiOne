import React, { useEffect, useState } from "react";
import "./PaymentManagement.css";
import api from "./api/api";
import { useNavigate } from "react-router-dom";

export default function PaymentManagement() {
  const navigate = useNavigate();

  // ⭐ NEW: Store fetched bus payments
  const [busPayments, setBusPayments] = useState([]);

  // ⭐ NEW: Fetch payments from backend
  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const res = await api.get("/payments/bus"); // your backend API
        setBusPayments(res.data);
      } catch (err) {
        console.error("Error loading payments:", err);
      }
    };

    fetchPayments();
  }, []);

  return (
    <div className="pm-container">
      <header className="pm-header">
        <button className="pm-back-button" onClick={() => navigate(-1)}>←</button>
        <h1 className="pm-title">Manage Payments</h1>
      </header>

      <section className="pm-section">
        <h2 className="pm-section-title">CUMTA UPI</h2>

        <div className="pm-card">
          <div className="pm-card-icon">
            <img src="/logo1.png" alt="CUMTA UPI" />
          </div>
          <div className="pm-card-text">
            <p className="pm-card-title">CUMTA UPI Management</p>
            <p className="pm-card-subtitle">Manage everything related to your UPI 1-Click</p>
          </div>

          <div
            className="pm-card-arrow"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/cumta-upi")}
          >
            ›
          </div>
        </div>
      </section>

      {/* ⭐ NEW SECTION — Bus Scan History */}
      <section className="pm-section">
        <h2 className="pm-section-title">Bus Ticket History</h2>

        {busPayments.length === 0 ? (
          <p style={{ color: "#888", paddingLeft: "10px" }}>
            No bus tickets scanned yet.
          </p>
        ) : (
          busPayments.map((item, index) => (
            <div key={index} className="pm-card">
              <div className="pm-card-icon">
                🚌
              </div>

              <div className="pm-card-text">
                <p className="pm-card-title">Ticket ID: {item.ticketId}</p>
                <p className="pm-card-subtitle">
                  Amount: ₹{item.amount} • {new Date(item.date).toLocaleString()}
                </p>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
