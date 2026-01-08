import React, { useState } from "react";
import api from "./api/api";

export default function Register() {
  
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    gender: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    try {
      const res = await api.post("/users", form);
      alert("User Registered! ID = " + res.data.id);
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div>
      <h2>Register User</h2>

      <input name="name" placeholder="Name" onChange={handleChange} /><br />
      <input name="mobile" placeholder="Mobile" onChange={handleChange} /><br />
      <input name="email" placeholder="Email" onChange={handleChange} /><br />

      <select name="gender" onChange={handleChange}>
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select><br /><br />

      <button onClick={submit}>Register</button>
    </div>
  );
}
