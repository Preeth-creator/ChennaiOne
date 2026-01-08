import React, { useState, useEffect } from "react";
import "./Search.css";
import { IoChevronBack } from "react-icons/io5";
import { FaClock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Search() {
  const navigate = useNavigate();

  const CURRENT_ADDRESS =
    "47 Bhagavathi Ammal St, Bharathi Nagar, Kolathur, Chennai";

  const [destination, setDestination] = useState("");
  const [recentPlaces, setRecentPlaces] = useState([]);

  // Load saved places
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("recentPlaces")) || [];
    setRecentPlaces(saved);
  }, []);

  // Save to localStorage
  const saveRecent = (place) => {
    if (!place.trim()) return;

    const updated = [place, ...recentPlaces.filter(p => p !== place)].slice(0, 5);
    setRecentPlaces(updated);
    localStorage.setItem("recentPlaces", JSON.stringify(updated));
  };

  // Enter key save
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && destination.trim() !== "") {
      saveRecent(destination.trim());
       navigate("/live-map", {
        state: {
          destination: destination.trim(),
        },
      });
      setDestination("");
    }
  };

  // ⭐ Use current address
  const useCurrentAddress = () => {
    setDestination(CURRENT_ADDRESS);
  };

  // ⭐ Delete recent place
  const deleteRecent = (placeToDelete) => {
    const updated = recentPlaces.filter(p => p !== placeToDelete);
    setRecentPlaces(updated);
    localStorage.setItem("recentPlaces", JSON.stringify(updated));
  };

  return (
    <div className="search-overlay">

      {/* Background */}
      <img src="/chennai.jpg" alt="background" className="search-bg" />

      {/* Middle Sheet */}
      <div className="search-sheet">

        {/* Back Button */}
        <div className="search-header">
          <button className="back-btn" onClick={() => navigate("/home")}>
            <IoChevronBack size={26} />
          </button>
        </div>

        {/* Search Box */}
        <div className="search-box">
          <div className="search-route-line"></div>

          {/* ⭐ CLICKABLE CURRENT ADDRESS */}
          <div
            className="search-current-address clickable"
            onClick={useCurrentAddress}
          >
            📍 {CURRENT_ADDRESS}
          </div>

          <input
            className="search-input"
            placeholder="Where are you going?"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            onKeyDown={handleKeyPress}
          />
        </div>

        {/* Quick Buttons */}
        <div className="quick-buttons">
          <button className="quick-btn">➕ Add Home</button>
          <button className="quick-btn">➕ Add Work</button>
          <button className="quick-btn">➕ Add Favourite</button>
        </div>

        {/* Recent Places with DELETE */}
        <div className="recent-section">
          {recentPlaces.map((place, index) => (
            <div key={index} className="recent-item">
              <FaClock className="recent-icon" />

              <div className="recent-text">
                <p className="recent-title">{place}</p>
                <p className="recent-sub">Saved location</p>
              </div>

              <button
                className="delete-btn"
                onClick={() => deleteRecent(place)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
