import React, { useState } from "react";
import API from "../api";

function BookAppointment({ doctor, onBooked }) {
  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [healthIssue, setHealthIssue] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = async () => {
    if (!patientName || !age || !gender || !healthIssue || !date || !time) {
      return alert("Fill all fields");
    }

    await API.post("/appointments", {
      patientName,
      age,
      gender,
      healthIssue,
      doctorName: doctor.name,
      specialization: doctor.specialization,
      date,
      time,
    });

    alert("Appointment booked successfully");
    if (onBooked) onBooked();
    setPatientName(""); setAge(""); setGender(""); setHealthIssue(""); setDate(""); setTime("");
  };

  return (
    <div className="doctor-card-ui" style={{ marginTop: "30px" }}>
      <h3>Book Appointment for {doctor.name}</h3>
      <input placeholder="Patient Name" value={patientName} onChange={(e) => setPatientName(e.target.value)} />
      <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />
      <select value={gender} onChange={(e) => setGender(e.target.value)}>
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
        <option>Other</option>
      </select>
      <input placeholder="Health Issue" value={healthIssue} onChange={(e) => setHealthIssue(e.target.value)} />
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      <button onClick={handleSubmit}>Confirm Booking</button>
    </div>
  );
}

export default BookAppointment;
