import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ViewProfile.css";
import api from "./api/api";


const ViewProfile = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    mobile: "",
    email: "",
    gender: "",
    assistance: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfile((prev) => ({
        ...prev,
        image: URL.createObjectURL(file),
      }));
    }
  };

 const handleSave = async () => {
  setIsEditing(false);

  try {
    const res = await api.post("/users/register", {
      name: profile.name,
      mobile: profile.mobile,
      email: profile.email,
      gender: profile.gender
    });

    console.log("Saved to DB:", res.data);
    alert("Profile saved successfully!");

  } catch (err) {
    console.error("Error saving:", err);
    alert("Failed to save!");
  }
};

  return (
    <div className="vp-container">

      {/* HEADER */}
      <div className="vp-header">
        <button className="vp-back" onClick={() => navigate(-1)}>←</button>
        <h2>My Profile</h2>
        <button className="vp-edit" onClick={() => (isEditing ? handleSave() : setIsEditing(true))}>
          {isEditing ? "Save" : "Edit"}
        </button>
      </div>

      {/* MAIN FLOW - IMAGE + INFO */}
      <div className="vp-main">

        {/* IMAGE SECTION */}
        <div className="vp-img-section">
          <div className="vp-img-circle">
            {profile.image ? (
              <img src={profile.image} alt="Profile" className="vp-img-preview" />
            ) : (
              <span className="vp-img-icon">👤</span>
            )}

            {isEditing && (
              <label className="vp-img-edit-btn">
                Change Photo
                <input type="file" accept="image/*" onChange={handleImageUpload} />
              </label>
            )}
          </div>
        </div>

        {/* INFORMATION SECTION */}
        <div className="vp-info">

          {/* NAME */}
          <div className="vp-row">
            <p className="vp-label"> Name </p>
            {isEditing ? (
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                className="vp-input"
                placeholder="Enter Name"
              />
            ) : (
              <p className="vp-value">{profile.name || "Add Now"}</p>
            )}
          </div>

          {/* MOBILE NUMBER → NOW EDITABLE */}
          <div className="vp-row">
            <p className="vp-label">Mobile No</p>
            {isEditing ? (
              <input
                type="text"
                name="mobile"
                value={profile.mobile}
                onChange={handleChange}
                className="vp-input"
              />
            ) : (
              <p className="vp-value">{profile.mobile}</p>
            )}
          </div>

          {/* EMAIL */}
          <div className="vp-row">
            <p className="vp-label">Email ID</p>
            {isEditing ? (
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                className="vp-input"
                placeholder="Enter Email"
              />
            ) : (
              <p className="vp-value">{profile.email || "Add Now"}</p>
            )}
          </div>

          {/* GENDER */}
          <div className="vp-row">
            <p className="vp-label">Gender</p>
            {isEditing ? (
              <select name="gender" value={profile.gender} onChange={handleChange} className="vp-input">
                <option>Unknown</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            ) : (
              <p className="vp-value">{profile.gender}</p>
            )}
          </div>

          

        </div>
      </div>
    </div>
  );
};

export default ViewProfile;
