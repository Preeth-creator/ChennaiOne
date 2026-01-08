import { useNavigate } from "react-router-dom";
import "./SafetyMobile.css";

export default function SafetyMobile() {
  const navigate = useNavigate();

  return (
    <div className="mobile-wrapper">

      {/* Header */}
      <div className="safety-header">
           <i
  className="bi bi-arrow-left back-btn"
  onClick={() => navigate("/profile")}
></i>
        <h2>Safety</h2>
      </div>

      {/* Banner Card */}
      <div className="safety-card">
        <img
          src="https://cdn.dribbble.com/users/1355613/screenshots/15081169/media/b0b7e6804c3cffb0c03546fccf9fbea5.png"
          alt="Safety"
          className="safety-banner"
        />

        <h3>Trusted Contacts</h3>
        <p>Share ride details with trusted contacts for added safety</p>
      </div>

      {/* Safety Setup Section */}
      <div className="section-header">
        <span>Safety Setup</span>
        <span className="progress">0/3 Complete</span>
      </div>

      <div className="menu-list">

        <div className="menu-item">
          <div className="icon-box blue">
            <i className="bi bi-person-lines-fill"></i>
          </div>
          <div className="menu-text">
            <h4>Trusted Contacts</h4>
            <p>Enables Live Tracking and In App Chat</p>
          </div>
          <i className="bi bi-chevron-right"></i>
        </div>

        <div className="menu-item">
          <div className="icon-box blue">
            <i className="bi bi-shield-check"></i>
          </div>
          <div className="menu-text">
            <h4>Safety Check ins</h4>
          </div>
          <i className="bi bi-chevron-right"></i>
        </div>

        <div className="menu-item">
          <div className="icon-box blue">
            <i className="bi bi-list-task"></i>
          </div>
          <div className="menu-text">
            <h4>Emergency Actions</h4>
          </div>
          <i className="bi bi-chevron-right"></i>
        </div>

      </div>

      {/* More Safety */}
      <h3 className="more-safety">More Safety Measures</h3>

      <div className="info-box">
        <h4>How can trusted contacts help?</h4>
        <p>Your trusted contacts will get notified in case of emergencies.</p>
      </div>

    </div>
  );
}
