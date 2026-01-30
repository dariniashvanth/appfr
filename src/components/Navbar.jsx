function Navbar({ onNewAppointment }) {
  return (
    <div
      className="navbar"
      style={{
        display: "flex",
        alignItems: "center",
        padding: "0 20px",   // same as dashboard-content
        backgroundColor: "#f4f4f4",
        height: "60px",
      }}
    >
      {/* Inner container: WELCOME + Search + Button */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          gap: "12px",
        }}
      >
        {/* Welcome text */}
        <div style={{ fontWeight: "bold", fontSize: "32px" }}>
          Welcome,
        </div>

        {/* Search input */}
        <div style={{ position: "relative", flex: 1 }}>
          <input
            type="text"
            placeholder="Search doctors..."
            style={{
              width: "100%",
              padding: "10px 36px 10px 12px", // space for icon
              fontSize: "15px",
              borderRadius: "10px",
              border: "1px solid #ccc",
            }}
          />
          {/* Search icon inside input */}
          <span
            style={{
              position: "absolute",
              right: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              pointerEvents: "none",
              color: "#888",
              fontSize: "16px",
            }}
          >
            🔍
          </span>
        </div>

        {/* New Appointment button */}
        <button
          style={{
            backgroundColor: "#10b981",
            color: "white",
            border: "none",
            padding: "10px 16px",
            fontSize: "15px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
          onClick={onNewAppointment}
        >
          New Appointment
        </button>
      </div>
    </div>
  );
}

export default Navbar;
