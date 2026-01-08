import {  useNavigate } from "react-router-dom";
import "./Live.css";

function Live() {
   const navigate = useNavigate(); 
  return (
    <div className="live-container">
      
      <img className="road"src="/road.jpg" alt="all" />
  
      <button className="journey"  onClick={() => navigate("/next")} >→ Plan Your Journey!</button>
 {/* Navbar buttons */}
  <div className="navbar-container">
      <div className="navbar-buttons">
        <button onClick={() => navigate("/")} className="nav-btn"><i class="fa-solid fa-arrow-right-arrow-left"></i><br></br>Home</button>
        <button onClick={() => navigate("/passes")} className="nav-btn"><i class="fa-solid fa-shapes"></i><br></br>Passes</button>
        <button onClick={() => navigate("/live")} className="nav-btn"><i class="fa-regular fa-circle-dot"></i><br></br>Live</button>
        <button onClick={() => navigate("/ticket")} className="nav-btn"><i class="fa-solid fa-ticket-simple fa-rotate-90"></i><br></br>Ticket</button>
        <button onClick={() => navigate("/profile")} className="nav-btn"><i class="fa-solid fa-user"></i><br></br>Profile</button>
      </div>
      </div>



    </div>
  );
}

export default Live;







