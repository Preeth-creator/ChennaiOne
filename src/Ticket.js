import { useNavigate } from "react-router-dom";
import "./Ticket.css";

function Ticket() {
  const navigate = useNavigate();

  return (
    <div>
      <img className="image" src="/tic.jpg" alt="all" />

      {/* ⭐ THIS BUTTON NOW GOES TO PASSES PAGE */}
      <button 
        className="buttons" 
        onClick={() => navigate("/passes")}
      >
        Buy Your Pass Now!
      </button>

      {/* Navbar */}
      <div className="navbar-container">
        <div className="navbar-buttons">
          <button onClick={() => navigate("/")} className="nav-btn"><i className="fa-solid fa-arrow-right-arrow-left"></i><br />Home</button>
          <button onClick={() => navigate("/passes")} className="nav-btn"><i className="fa-solid fa-shapes"></i><br />Passes</button>
          <button onClick={() => navigate("/live")} className="nav-btn"><i className="fa-regular fa-circle-dot"></i><br />Live</button>
          <button onClick={() => navigate("/ticket")} className="nav-btn"><i className="fa-solid fa-ticket-simple fa-rotate-90"></i><br />Ticket</button>
          <button onClick={() => navigate("/profile")} className="nav-btn"><i className="fa-solid fa-user"></i><br />Profile</button>
        </div>
      </div>
    </div>
  );
}

export default Ticket;
