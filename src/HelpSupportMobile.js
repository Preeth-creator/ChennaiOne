import "./HelpSupportMobile.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useNavigate } from "react-router-dom";

export default function HelpSupportMobile() {
      const navigate = useNavigate();
  return (
    <div className="help-container">

      {/* Header */}
      <div className="help-header">
       <i
  className="bi bi-arrow-left back-btn"
  onClick={() => navigate("/profile")}
></i>
        <h2>Help and Support</h2>
      </div>

      <h3 className="topics-title">All Topics</h3>

      {/* Topics Card */}
      <div className="topics-card">

        <div className="topic-item">
          <span><div className="info-icon">i</div> About App</span>
          <i className="bi bi-chevron-right arrow"></i>
        </div>

        <div className="topic-item">
          <span><div className="info-icon">i</div> App Registration</span>
          <i className="bi bi-chevron-right arrow"></i>
        </div>

        <div className="topic-item">
          <span><div className="info-icon">i</div> App Features</span>
          <i className="bi bi-chevron-right arrow"></i>
        </div>

        <div className="topic-item">
          <span><div className="info-icon">i</div> Ticket Booking</span>
          <i className="bi bi-chevron-right arrow"></i>
        </div>

        <div className="topic-item">
          <span><div className="info-icon">i</div> Journey Related Issues</span>
          <i className="bi bi-chevron-right arrow"></i>
        </div>

        <div className="topic-item">
          <span><div className="info-icon">i</div> Payment Related Issues</span>
          <i className="bi bi-chevron-right arrow"></i>
        </div>

        <div className="topic-item">
          <span><div className="info-icon">i</div> QR Code and Validation</span>
          <i className="bi bi-chevron-right arrow"></i>
        </div>

        <div className="topic-item">
          <span><div className="info-icon">i</div> Security, Safety and Support</span>
          <i className="bi bi-chevron-right arrow"></i>
        </div>

        {/* Delete Account */}
        <div className="topic-item">
          <span className="delete-item">
            <i className="bi bi-trash-fill delete-icon"></i>
            Delete Account
          </span>
          <i className="bi bi-chevron-right arrow"></i>
        </div>
      </div>
    </div>
  );
}
