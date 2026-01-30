import React from "react";

function Doctorcard({ doctor, onBook }) {
  return (
    <div className="doctor-card-ui">
      <img src={doctor.image} alt={doctor.name} className="doctor-img" />

      <h4>{doctor.name}</h4>
      <p style={{ fontSize: "14px", color: "#444" }}>{doctor.clinic}</p>
      <p className="spec">{doctor.specialization}</p>

      <button onClick={onBook}>Book Appointment</button>
    </div>
  );
}

export default Doctorcard;
