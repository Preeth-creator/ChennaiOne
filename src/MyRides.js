import "./MyRides.css";

export default function MyRides() {
  return (
    <div className="mobile-container">
      <h2 className="mobile-title">My Rides</h2>

      <div className="rides-empty-box">
        <img
          src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
          alt="No rides"
          className="rides-image"
        />

        <p className="rides-text">You have no rides yet.</p>

        <button className="book-btn">Book your first ride now</button>
      </div>
    </div>
  );
}
