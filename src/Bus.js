import React, { useState, useEffect } from "react";
import { Html5Qrcode } from "html5-qrcode";
import "./Bus.css";
import { useLocation, useNavigate } from "react-router-dom";

const thirukuralList = [
  "அகர முதல எழுத்தெல்லாம் ஆதி பகவன் முதற்றே உலகு.",
  "கற்றதனால் ஆய பயனென்கொல் வாலறிவன் நற்றாள் தொழாஅர் எனின்.",
  "மலர்மிசை ஏகினான் மாணடி சேர்வார்க்கு",
  "நிலமிசை நீடுவாழ் வார்.",
];

const Bus = () => {
  const [input, setInput] = useState("");
  const [kuralIndex, setKuralIndex] = useState(0);
  const [showScanner, setShowScanner] = useState(false);
  const [qrInstance, setQrInstance] = useState(null);

  const location = useLocation();
  const navigate = useNavigate(); // ✅ ADDED

  /* ---------------- SAVE PAYMENT ---------------- */
  const saveBusPayment = async () => {
    try {
      await fetch("http://localhost:9096/api/payments/otp/success", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: 1,
          transportType: "BUS",
          amount: Math.floor(Math.random() * 25) + 1,

        }),
      });
    } catch (err) {
      console.error("Payment error:", err);
    }
  };

  const letters = ["J", "K", "I"];
  const numbers = ["1","2","3","4","5","6","7","8","9","0"];

  /* ---------------- AUTO CHANGE THIRUKURAL ---------------- */
  useEffect(() => {
    const interval = setInterval(() => {
      setKuralIndex((prev) => (prev + 1) % thirukuralList.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  /* ---------------- QR SCANNER (FIXED) ---------------- */
  useEffect(() => {
    if (!showScanner) return;

    let qr;

    try {
      qr = new Html5Qrcode("qr-reader");
      setQrInstance(qr);

      qr.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: 250 },
        (decodedText) => {
          setInput(decodedText);
          saveBusPayment();

          qr.stop()
            .then(() => qr.clear())
            .catch(() => {});

          setShowScanner(false);
        }
      );
    } catch (err) {
      console.error("QR Scanner error:", err);
    }

    return () => {
      if (qr) {
        qr.stop().then(() => qr.clear()).catch(() => {});
      }
    };
  }, [showScanner]);

  /* ---------------- BOOK BUS ---------------- */
  const handleBook = () => {
    if (!input) {
      alert("Enter or Scan Ticket ID");
      return;
    }

    const bookingData = {
      ticketId: input,
      transport: "BUS",
      amount: Math.floor(Math.random() * 25) + 1,
      time: new Date().toLocaleString(),
    };

    // Save for BookingSummary
    localStorage.setItem("lastBooking", JSON.stringify(bookingData));

    saveBusPayment();
    alert("Bus Ticket Booked");
    setInput("");

    navigate("/booking"); // ✅ ADDED (ONLY THIS)
  };

  return (
    <div className="bus-overlay">
      <img src="/stop.jpg" className="bus-bg" alt="bus" />

      <div className="bus-sheet">
        <div className="bus-notch"></div>

        <div className="kural-card">
          <div className="kural-stars">****</div>
          <p className="kural-text">{thirukuralList[kuralIndex]}</p>
          <div className="kural-line"></div>
        </div>


        <button className="primary-btn" onClick={handleBook}>
          BOOK BUS TICKET →
        </button>

        <button
          className="secondary-btn"
          onClick={() => setShowScanner(true)}
        >
          📷 Scan QR
        </button>

        <div className="ticket-input">
          {input || "Enter Ticket ID"}
        </div>

        <div className="keyboard">
          <div className="letters">
            {letters.map((l) => (
              <button
                key={l}
                onClick={() => setInput((prev) => prev + l)}
              >
                {l}
              </button>
            ))}
          </div>

          <div className="numbers">
            {numbers.slice(0, 9).map((n) => (
              <button
                key={n}
                onClick={() => setInput((prev) => prev + n)}
              >
                {n}
              </button>
            ))}

            <span></span>

            <button onClick={() => setInput((prev) => prev + "0")}>
              0
            </button>

            <button
              className="clear"
              onClick={() => setInput("")}
            >
              ✕
            </button>
          </div>
        </div>

        {showScanner && (
          <div className="scanner-popup">
            <div id="qr-reader"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Bus;
