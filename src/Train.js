import React, { useState, useEffect } from "react";
import "./Train.css";
import { FiEdit3 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function Train() {
  const [source, setSource] = useState("Perambur Loco Works");
  const [isEditingSource, setIsEditingSource] = useState(false);

  const [destination, setDestination] = useState("");
  const [recent, setRecent] = useState([]);

  const navigate = useNavigate();

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("trainRecent")) || [];
    setRecent(saved);
  }, []);

  // Save new destination
  const saveDestination = () => {
    if (!destination.trim()) return;

    const updated = [
      destination.trim(),
      ...recent.filter(item => item !== destination.trim())
    ].slice(0, 5);

    setRecent(updated);
    localStorage.setItem("trainRecent", JSON.stringify(updated));
    setDestination("");
  };

  // Delete destination
  const deleteDestination = (itemToDelete) => {
    const updated = recent.filter(item => item !== itemToDelete);
    setRecent(updated);
    localStorage.setItem("trainRecent", JSON.stringify(updated));
  };

  return (
    <div className="train-overlay">
      <img src="/local.jpg" alt="metro" className="train-bg" />

      <div className="train-sheet">
        <div className="train-notch"></div>
        <h2 className="train-title">Book Train</h2>

        {/* SOURCE */}
        <div className="train-field">
          <label className="train-label">Source station</label>

          <div className="train-input-box">
            {isEditingSource ? (
              <input
                className="train-input"
                value={source}
                autoFocus
                onChange={(e) => setSource(e.target.value)}
                onBlur={() => setIsEditingSource(false)}
                onKeyDown={(e) => e.key === "Enter" && setIsEditingSource(false)}
              />
            ) : (
              <>
                <p className="train-input-text">{source}</p>
                <FiEdit3
                  className="train-edit-icon"
                  onClick={() => setIsEditingSource(true)}
                />
              </>
            )}
          </div>
        </div>

        <div className="train-down-arrow">˅</div>

        {/* DESTINATION */}
        <div className="train-field">
          <label className="train-label">Destination station</label>
          <div className="train-input-box">
            <input
              className="train-input"
              placeholder="Enter Destination Station"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && saveDestination()}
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
