import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { IoChevronBack } from "react-icons/io5";
import "./LiveMap.css";

export default function LiveMap() {
  const location = useLocation();
  const navigate = useNavigate();

  const destination = location.state?.destination;

  if (!destination) {
    return <p>No destination selected</p>;
  }

return (
  <div className="map-page">

    <div className="map-header">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <IoChevronBack size={26} />
      </button>
      <h3>{destination}</h3>
    </div>

    {/* FULL MAP */}
    <iframe
      title="Live Map"
      className="map-frame"
      src={`https://www.google.com/maps?q=${encodeURIComponent(
        destination
      )}&output=embed`}
      loading="lazy"
    ></iframe>

    {/* CONFIRM BUTTON */}
    <button
      style={{
        position: "fixed",
        bottom: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        padding: "14px 30px",
        background: "#ff3b30",
        color: "#fff",
        borderRadius: "20px",
        border: "none",
        fontSize: "16px",
        fontWeight: "700",
      }}
      onClick={() =>
        navigate("/bus", { state: { destination } })
      }
    >
      CONFIRM & BOOK BUS →
    </button>

  </div>
);

}
