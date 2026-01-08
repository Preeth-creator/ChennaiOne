// src/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9096/api/payments", // Base URL for payments
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
