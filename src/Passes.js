import React from "react";
import { useNavigate } from "react-router-dom";
import "./Passes.css";
import { FaBus, FaSearch, FaTrain, FaSubway, FaLocationArrow } from "react-icons/fa";

const Passes = () => {
  const navigate = useNavigate();   // ✔️ Correct place for Hook

  return (
    <div className="services-container">
      <p className="para">
        <b>Explore City With Passes</b>
      </p>

      {/* Top Nearby Card */}
      <div className="top-card1">
        <p><b>Month starting from just 1000 </b></p>
        <button className="button">Buy Now</button>
      </div>

      <p className="para2">Other Passes</p>

      <div className="top-card2">
        <p className="word">Metro Passes</p>
        <div className="box1">
          <p className="clock">
            <i className="fa-regular fa-clock"></i> Coming Soon
          </p>
        </div>
      </div>

      <div className="navbar-container">
        <div className="navbar-buttons">
          <button onClick={() => navigate("/")} className="nav-btn">
            <i className="fa-solid fa-arrow-right-arrow-left"></i>
            <br />Home
          </button>

          <button onClick={() => navigate("/passes")} className="nav-btn">
            <i className="fa-solid fa-shapes"></i>
            <br />Passes
          </button>

          <button onClick={() => navigate("/live")} className="nav-btn">
            <i className="fa-regular fa-circle-dot"></i>
            <br />Live
          </button>

          <button onClick={() => navigate("/ticket")} className="nav-btn">
            <i className="fa-solid fa-ticket-simple fa-rotate-90"></i>
            <br />Ticket
          </button>

          <button onClick={() => navigate("/profile")} className="nav-btn">
            <i className="fa-solid fa-user"></i>
            <br />Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Passes;
