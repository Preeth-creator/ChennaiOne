import React from "react";
import { useNavigate } from "react-router-dom"; // ← import useNavigate

function AddHome() {
  const navigate = useNavigate(); // ← define navigate

  return (
    <div>
      <button class="button-left">
  <i class="fa-solid fa-circle-left"></i>
</button>

    </div>
  );
}

export default AddHome;
