import React from "react";
import "./Favourites.css";
import { FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Favourites = () => {
  const navigate = useNavigate();

  return (
    <div className="favpage-container">

      <div className="favpage-header">
        <button className="back-arrow" onClick={() => navigate("/profile")}>←</button>
        <h2>Favourites</h2>
      </div>

      {/* HOME CARD */}
      <div className="home-card">
        <img
          src="https://cdn-icons-png.flaticon.com/512/619/619034.png"
          alt="home-icon"
          className="home-icon"
        />

        <h3 className="home-title">Add Home</h3>

        <p className="home-desc">
          Adding home address helps you to <br /> find commutes more easily
        </p>

        <button className="home-btn">
          <FaPlus className="home-btn-icon" />
          Enter Home Location
        </button>
      </div>

      {/* WORK ROW */}
      <div className="work-row">
        <FaPlus className="work-plus" />
        <span>Add Work</span>
      </div>

    </div>
  );
};

export default Favourites;
