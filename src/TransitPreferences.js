import { useNavigate } from "react-router-dom";
import "./TransitPreferences.css";

const TransitPreferences = () => {
  const navigate = useNavigate();

  return (
    <div className="tp-container">

      {/* HEADER */}
      <div className="tp-header">
        <button className="tp-back" onClick={() => navigate("/profile")}>←</button>
        <h2>Transit Preferences</h2>
      </div>

      {/* BUS TRANSIT */}
      <div className="tp-section">
        <div className="tp-row">
          <div className="tp-icon yellow">
            <i className="fas fa-bus"></i>
          </div>
          <div className="tp-details">
            <h3>Bus Transit</h3>
            <p>Frequently available</p>
          </div>

          <label className="tp-switch">
            <input type="checkbox" defaultChecked />
            <span className="slider"></span>
          </label>
        </div>

        <div className="tp-options">
          <button className="tp-option-btn">Ordinary ▾</button>
          <button className="tp-option-btn">Express ▾</button>
          <button className="tp-option-btn">Deluxe ▾</button>
          <button className="tp-option-btn">AC ▾</button>
        </div>
      </div>

      <hr />

      {/* METRO TRANSIT */}
      <div className="tp-section">
        <div className="tp-row">
          <div className="tp-icon blue">
            <i className="fas fa-train"></i>
          </div>
          <div className="tp-details">
            <h3>Metro Transit</h3>
            <p>Less Frequently available</p>
          </div>

          <label className="tp-switch">
            <input type="checkbox" defaultChecked />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      <hr />

      {/* LOCAL TRAIN */}
      <div className="tp-section">
        <div className="tp-row">
          <div className="tp-icon green">
            <i className="fas fa-subway"></i>
          </div>
          <div className="tp-details">
            <h3>Local Train</h3>
            <p>Less Frequently available</p>
          </div>

          <label className="tp-switch">
            <input type="checkbox" defaultChecked />
            <span className="slider"></span>
          </label>
        </div>

        <div className="tp-options">
          <button className="tp-option-btn">First Class ▾</button>
          <button className="tp-option-btn">Second Class ▾</button>
        </div>
      </div>

      <hr />

      {/* LAST MILE */}
      <div className="tp-section">
        <div className="tp-row">
          <div className="tp-details-only">
            <h3>Last Mile Connection</h3>
            <p>Frequently available</p>
          </div>

          <label className="tp-switch">
            <input type="checkbox" defaultChecked />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      {/* FOOTER BUTTON */}
      <button className="tp-confirm">Confirm</button>

    </div>
  );
};

export default TransitPreferences;
