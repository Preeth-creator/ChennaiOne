import React from "react";
import { useNavigate } from "react-router-dom";
import './App.css';
import { FaBus, FaTicketAlt, FaQrcode } from "react-icons/fa";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="navbar-container">
      {/* Mini bus booking box */}
      

      {/* Navbar buttons */}
      <div className="navbar-buttons">
        <button onClick={() => navigate("/")} className="nav-btn">Home</button>
        <button onClick={() => navigate("/services")} className="nav-btn">Services</button>
        <button onClick={() => navigate("/live")} className="nav-btn">Live</button>
        <button onClick={() => navigate("/ticket")} className="nav-btn">Ticket</button>
        <button onClick={() => navigate("/profile")} className="nav-btn">Profile</button>
      </div>
    </div>
  );
};

export default Navbar;
