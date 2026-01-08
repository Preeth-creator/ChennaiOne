import React from "react";
import "./TrainBooking.css";

export default function TrainBooking() {
  return (
    <div className="train-full-page">

      {/* TOP BACKGROUND IMAGE */}
      <div className="train-bg-top"></div>

      {/* BOTTOM SHEET */}
      <div className="train-bottom-sheet">

        {/* Header */}
        <div className="sheet-header">
          <div className="close-btn">
            <i className="bi bi-x-lg"></i>
          </div>
          <h3>Book Train</h3>
          <div style={{ width: "28px" }}></div>
        </div>

        {/* Source Box */}
        <div className="sheet-box">
          <div className="sheet-label">Source station</div>
          <div className="sheet-value underline">Perambur Loco Works</div>
          <button className="edit-btn">
            <i className="bi bi-pencil"></i>
          </button>
        </div>

        {/* Divider */}
        <div className="divider-bar"></div>

        {/* Destination Box */}
        <div className="sheet-box second">
          <div className="sheet-label">Destination station</div>
          <div className="sheet-value gray underline">Enter Destination Station</div>
        </div>

      </div>

    </div>
  );
}
