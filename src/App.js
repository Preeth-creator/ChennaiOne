import React, { useState } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import NextPage from "./NextPage";
import Bus from "./Bus";
import AddHome from './AddHome';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Passes from "./Passes";
import Live from "./Live";
import Ticket from "./Ticket";
import Profile from "./Profile";
import Register from "./Register";
import "./Live.css";
import Favourites from "./Favourites";
import TransitPreferences from "./TransitPreferences";
import PaymentManagement from "./PaymentManagement";
import ShareFriends from "./ShareFriends";
import MyRides from "./MyRides";
import AboutUs from "./AboutUs";
import AppLanguage from "./AppLanguage";
import LogoutPage from "./LogoutPage"; 
import ViewProfile from "./ViewProfile";
import HelpSupportMobile from './HelpSupportMobile';
import SafetyMobile from './SafetyMobile';
import Train from './Train';
import Metro from './Metro';
import Search from './Search';
import BookingSummary from './BookingSummary';
import LiveMap from "./LiveMap";


function Home() {
  const navigate = useNavigate();

  // State for which Explore button is clicked
  const [clicked, setClicked] = useState("heritage");

  // Map of images for each Explore category
  const imagesMap = {


    heritage: ["heritage1.jpg", "heritage2.jpg","heritage3.jpg","heritage4.jpg"],
    museum: ["museum1.jpg", "museum2.jpg"],
    park: ["park1.jpg", "park2.jpg"],
    beach: ["beach1.jpg", "beach2.jpg","beach3.jpg"],
  };

  return (
    <div className="App">
      <header className="App-header">

        {/* Google Maps iframe */}
        <iframe
          title="google-maps"
          src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d31086.072100523164!2d80.21067670872351!3d13.114447327115293!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1smax%20locations!5e0!3m2!1sen!2sin!4v1748375711884!5m2!1sen!2sin"
          style={{ height: "300px", width: "1000px",marginLeft:"0px" }}
        ></iframe>

        {/* Plan Your Journey button */}
       <button className="journey-btn"  onClick={() => navigate("/next")} >→ Plan Your Journey!</button>


        {/* Transport buttons */}
        <div className="transport-box">
          
          <div className="transport-item">
            <div className="circle yellow">
              <button className='bus' onClick={()=> navigate("/bus")}><i className="bi bi-bus-front-fill"></i></button>
            </div>
            <p>Bus</p>
          </div>

          <div className="transport-item">
            <div className="circle green">
              <button className='train' onClick={()=> navigate("/train")}><i className="bi bi-train-front-fill"></i></button>
            </div>
            <p>Train</p>
          </div>

          <div className="transport-item">
            <div className="circle blue">
              <button className='metro'onClick={()=> navigate("/metro")}><i className="bi bi-train-lightrail-front"></i></button>
            </div>
            <p>Metro</p>
          </div>

          <div className="transport-item">
            <div className="circle gray">
              <button className='search'onClick={()=> navigate("/search")}><i className="bi bi-search"></i></button>
            </div>
            <p>Search</p>
          </div>
        </div>

        {/* Favorites Section */}
        <h1 className="fav">Favorites</h1>
        <button className="fav-btn" onClick={() => navigate("/addhome")}>
          <i className="fa-solid fa-circle-plus"></i> Add Home
        </button>
        <button className="fav-btn" onClick={() => navigate("/addhome")}>
          <i className="fa-solid fa-circle-plus"></i> Add Work
        </button>
        <button className="fav-btn" onClick={() => navigate("/addhome")}>
          <i className="fa-solid fa-circle-plus"></i> Add Favourite
        </button>

        {/* Carousel */}
        <div
          id="adCarousel"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
          data-bs-interval="1000"
        >
          <div className="carousel-indicators">
            {[...Array(7)].map((_, i) => (
              <button
                key={i}
                type="button"
                data-bs-target="#adCarousel"
                data-bs-slide-to={i}
                className={i === 0 ? "active" : ""}
              ></button>
            ))}
          </div>

          <div className="carousel-inner">
            {[...Array(7)].map((_, i) => (
              <div key={i} className={`carousel-item ${i === 0 ? "active" : ""}`}>
                <div className="card ad-card">
                  <img src={`${i + 1}.png`} className="card-img-top" alt={`Ad ${i+1}`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Explore Section */}
        <h1 className="explore-heading">Explore</h1>
        <div className="explore-buttons">
          {["heritage", "museum", "park", "beach"].map((name) => (
            <button 
              key={name} 
              className="explore-btn"
              onClick={() => setClicked(name)}
              style={{ margin: "5px" }}
            >
              {name.charAt(0).toUpperCase() + name.slice(1)}
            </button>
          ))}
        </div>

        {/* Display images based on clicked button */}
        <div className="images" style={{ marginTop: "10px" }}>
          {clicked &&
            imagesMap[clicked].map((src, i) => (
              <img key={i} src={src} alt={src} style={{ margin: "5px", width: "290px", height:"300px" , borderRadius:"10%",marginLeft:"60px",}} />
            ))}
        </div>

 {/* Navbar buttons */}
 <div className="navbar-container">
      <div className="navbar-buttons">
        <button onClick={() => navigate("/")} className="nav-btn"><i className="fa-solid fa-arrow-right-arrow-left"></i><br></br>Home</button>
        <button onClick={() => navigate("/passes")} className="nav-btn"><i className="fa-solid fa-shapes"></i><br></br>Passes</button>
        <button onClick={() => navigate("/live")} className="nav-btn"><i className="fa-regular fa-circle-dot"></i><br></br>Live</button>
        <button onClick={() => navigate("/ticket")} className="nav-btn"><i className="fa-solid fa-ticket-simple fa-rotate-90"></i><br></br>Ticket</button>
        <button onClick={() => navigate("/profile")} className="nav-btn"><i className="fa-solid fa-user"></i><br></br>Profile</button>
        <button onClick={() => navigate("/booking")} className="nav-btn"><i class="fa-solid fa-wifi"></i><br></br>Booking</button>
      </div>
      </div>


      </header>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/next" element={<NextPage />} />
        <Route path="/bus" element={<Bus />} />
        <Route path="/train" element={<Train />} />
        <Route path="/metro" element={<Metro />} />
        <Route path="/search" element={<Search />} />
        <Route path="/addhome" element={<AddHome />} />
         <Route path="/Passes" element={<Passes/>} />
        <Route path="/live" element={<Live />} />
        <Route path="/ticket" element={<Ticket />} />
          <Route path="/booking" element={<BookingSummary />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/favourites" element={<Favourites />} />
        <Route path="/transit-preferences" element={<TransitPreferences />} />
        <Route path="/payment-management" element={<PaymentManagement />} />
        <Route path="/share-friends" element={<ShareFriends />} />
        <Route path="/my-rides" element={<MyRides />} />
        <Route path="/help-support" element={<HelpSupportMobile />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/app-language" element={<AppLanguage />} />
        <Route path="/logout" element={<LogoutPage />} />
        <Route path="/viewprofile" element={<ViewProfile />} />
        <Route path="/register" element={<Register />} />
         <Route path="/safety" element={<SafetyMobile />} />
         <Route path="/search" element={<Search />} />
       <Route path="/live-map" element={<LiveMap />} />


   

      </Routes>
    </BrowserRouter> 
  );
}

export default App;


