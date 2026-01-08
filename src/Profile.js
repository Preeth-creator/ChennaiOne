import React from "react";
import { useNavigate } from "react-router-dom";

import {
  FaHeart,
  FaWallet,
  FaShareAlt,
  FaHeadphones,
  FaShieldAlt,
  FaInfoCircle,
  FaLanguage,
  FaSignOutAlt,
  FaBus,
} from "react-icons/fa";

import { MdDirectionsTransitFilled } from "react-icons/md";

import "./Profile.css";

const Profile = () => {
  const navigate = useNavigate();

  return (
    <div className="profile-container">
      {/* Top Section */}
      <div className="profile-top">
        <div className="avatar" aria-hidden="true" />
        <div className="profile-meta">
          <p className="number">8438205561</p>
          <button
            className="viewprofile"
            onClick={() => {
              navigate("/viewprofile");
            }}
            >View Profile
          </button>
        </div>
      </div>

      {/* List (plain rows with separators) */}
      <div className="list">
        <button className="item" onClick={() => navigate("/favourites")}>
          <FaHeart className="icon" />
          <span>Favourites</span>
          <span className="arrow">›</span>
        </button>

        <button
          className="item"
          onClick={() => navigate("/transit-preferences")}
        >
          <MdDirectionsTransitFilled className="icon" />
          <span>Transit Preferences</span>
          <span className="arrow">›</span>
        </button>

        <button
          className="item"
          onClick={() => navigate("/payment-management")}
        >
          <FaWallet className="icon" />
          <span>Payment Management</span>
          <span className="arrow">›</span>
        </button>

        <button className="item" onClick={() => navigate("/my-rides")}>
          <FaBus className="icon" />
          <span>My Rides</span>
          <span className="arrow">›</span>
        </button>

        <button className="item" onClick={() => navigate("/help-support")}>
          <FaHeadphones className="icon" />
          <span>Help and Support</span>
          <span className="arrow">›</span>
        </button>

        <button className="item" onClick={() => navigate("/safety")}>
          <FaShieldAlt className="icon" />
          <span>Safety</span>
          <span className="arrow">›</span>
        </button>

        <button className="item" onClick={() => navigate("/about-us")}>
          <FaInfoCircle className="icon" />
          <span>About Us</span>
          <span className="arrow">›</span>
        </button>

        <button className="item" onClick={() => navigate("/app-language")}>
          <FaLanguage className="icon" />
          <span>App Language</span>
          <span className="arrow">›</span>
        </button>

        <button className="item" onClick={() => navigate("/logout")}>
          <FaSignOutAlt className="icon" />
          <span>Logout</span>
          <span className="arrow">›</span>
        </button>
      </div>

      {/* Optional: bottom navigation (keeps mobile feel on phone and hides on wide screens) */}
      <nav className="bottom-nav" aria-label="primary">
        <div className="nav-item" onClick={() => navigate("/")}>
          <span className="nav-icon">🏠</span>
          <div className="nav-label">Home</div>
        </div>
        <div className="nav-item" onClick={() => navigate("/services")}>
          <span className="nav-icon">🔧</span>
          <div className="nav-label">Services</div>
        </div>
        <div className="nav-item center" onClick={() => navigate("/live")}>
          <span className="nav-center-circle" />
          <div className="nav-label">Live</div>
        </div>
        <div className="nav-item" onClick={() => navigate("/ticket")}>
          <span className="nav-icon">🎫</span>
          <div className="nav-label">Ticket</div>
        </div>
        <div className="nav-item" onClick={() => navigate("/profile")}>
          <span className="nav-icon">👤</span>
          <div className="nav-label">Profile</div>
        </div>
      </nav>


      <div className="navbar-container">
      <div className="navbar-buttons">
        <button onClick={() => navigate("/")} className="nav-btn"><i class="fa-solid fa-arrow-right-arrow-left"></i><br></br>Home</button>
        <button onClick={() => navigate("/passes")} className="nav-btn"><i class="fa-solid fa-shapes"></i><br></br>Passes</button>
        <button onClick={() => navigate("/live")} className="nav-btn"><i class="fa-regular fa-circle-dot"></i><br></br>Live</button>
        <button onClick={() => navigate("/ticket")} className="nav-btn"><i class="fa-solid fa-ticket-simple fa-rotate-90"></i><br></br>Ticket</button>
        <button onClick={() => navigate("/profile")} className="nav-btn"><i class="fa-solid fa-user"></i><br></br>Profile</button>
      </div>
      </div>

    </div>
  );
};

export default Profile;
