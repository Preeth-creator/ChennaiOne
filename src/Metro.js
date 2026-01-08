import React, { useState, useEffect } from "react";
import "./Metro.css";
import { IoClose } from "react-icons/io5";
import { FiEdit3 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function Metro() {
  const navigate = useNavigate();

  const [source] = useState("Anna Nagar East");
  const [destination, setDestination] = useState("");
  const [recent, setRecent] = useState([]);

  // Load metro history
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("metroRecent")) || [];
    setRecent(saved);
  }, []);

  const saveMetroDestination = () => {
    if (!destination.trim()) return;

    const updated = [
      destination.trim(),
      ...recent.filter(item => item !== destination.trim())
    ].slice(0, 5);

    setRecent(updated);
    localStorage.setItem("metroRecent", JSON.stringify(updated));
    setDestination("");
  };

  
  // Delete destination
  const deleteDestination = (itemToDelete) => {
    const updated = recent.filter(item => item !== itemToDelete);
    setRecent(updated);
    localStorage.setItem("trainRecent", JSON.stringify(updated));
  };

  return (
    <div className="metro-page">

      {/* Background image */}
      <img src="/tra.jpg" alt="metro" className="metro-bg" />

      {/* White sheet */}
      <div className="metro-sheet">

        <button className="metro-close-btn" onClick={() => navigate("/home")}>
          <IoClose size={28} />
        </button>

        <div className="metro-notch"></div>

        <h2 className="metro-title">Book Metro</h2>

        {/* Source */}
        <div className="metro-field">
          <label className="metro-label">Source station</label>

          <div className="metro-input-box">
            <p className="metro-input-text">{source}</p>
            <FiEdit3 className="metro-edit-icon" />
          </div>
        </div>

        <div className="metro-down-arrow">˅</div>

        {/* Destination */}
        <div className="metro-field">
          <label className="metro-label">Destination station</label>

          <div className="metro-input-box">
            <input
              className="metro-input"
              placeholder="Enter Destination Station"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && saveMetroDestination()}
            />
          </div>
        </div>


           {/* RECENT */}
        {recent.length > 0 && (
          <div className="recent-box">
            {recent.map((item, idx) => (
              <div key={idx} className="recent-item">
                <span>🚆 {item}</span>
                <button
                  className="delete-btn"
                  onClick={() => deleteDestination(item)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
