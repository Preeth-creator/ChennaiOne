import React, { useState, useEffect } from "react";
import "./NextPage.css";

function NextPage() {
  const [destination, setDestination] = useState("");
  const [recent, setRecent] = useState([]);

  // Load saved history
  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem("nextPageRecent")) || [];
    setRecent(savedList);
  }, []);

  // Save new destination
  const saveDestination = () => {
    if (!destination.trim()) return;

    const updated = [
      destination.trim(),
      ...recent.filter(item => item !== destination.trim())
    ].slice(0, 5);

    setRecent(updated);
    localStorage.setItem("nextPageRecent", JSON.stringify(updated));
    setDestination("");
  };

  // ❌ Delete one destination
  const deleteDestination = (itemToDelete) => {
    const updated = recent.filter(item => item !== itemToDelete);
    setRecent(updated);
    localStorage.setItem("nextPageRecent", JSON.stringify(updated));
  };

  return (
    <div className="nextpage-container">

      {/* Search Box */}
      <div className="search-box">
        <div className="icon-area">
          <div className="dot"></div>
          <div className="line"></div>
          <div className="arrow">↳</div>
        </div>

        <div className="text-area">
          <p className="top-text">14-A/7-A SRP Colony, Kolathur, Chennai</p>

          <input
            type="text"
            className="bottom-input"
            placeholder="Where are you going ?"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && saveDestination()}
          />
        </div>
      </div>

      {/* Recent List */}
      {recent.length > 0 && (
        <div className="recent-list">
          {recent.map((item, index) => (
            <div className="recent-item" key={index}>
              <span className="recent-text">🕑 {item}</span>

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
  );
}

export default NextPage;
