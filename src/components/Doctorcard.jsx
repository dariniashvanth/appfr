import React from "react";

function Doctorcard({ doctor, onBook }) {
  return (
    <div className="doctor-card-ui">
      <img src={doctor.image} alt={doctor.name} className="doctor-img" />

      <h4 style={{ textAlign: "left" , color: "#229b8b"}}>{doctor.name}</h4>
      <p style={{ fontSize: "13px", color: "#3d4343", textAlign: "left" , marginBottom: "5px"}}>
        {doctor.clinic}
      </p>
      {/* New description below clinic */}
      <p style={{ fontSize: "10px", color: "#666666c4", textAlign: "left", marginBottom: "5px" }}>
        Experienced in providing quality care. Available for consultations and follow-ups.
      </p>

      <button onClick={onBook}>Book Appointment</button>
    </div>
  );
}

export default Doctorcard;
