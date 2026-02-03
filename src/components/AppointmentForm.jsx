import React, { useState } from "react";
import API from "../api";

function AppointmentForm({ doctor, onClose, onBooked }) {
  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [healthIssue, setHealthIssue] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // Get available slots for selected date
  const availableSlots =
    doctor.availability?.find(a => a.date === date)?.slots || [];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!patientName || !age || !gender || !healthIssue || !date || !time) {
      alert("Please fill all fields");
      return;
    }

    // Post appointment
    try {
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
      onBooked(); // refresh appointments
      onClose(); // close modal
    } catch (err) {
      console.error(err);
      alert("Error booking appointment");
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          width: "350px",
        }}
      >
        <h3>Book Appointment</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Patient Name"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <select value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          <input
            type="text"
            placeholder="Health Issue"
            value={healthIssue}
            onChange={(e) => setHealthIssue(e.target.value)}
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <select value={time} onChange={(e) => setTime(e.target.value)}>
            <option value="">Select Time</option>
            {availableSlots.map((slot, index) => (
              <option key={index} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "10px",
              backgroundColor: "#108d7e",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Book Appointment
          </button>
          <button
            type="button"
            onClick={onClose}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "10px",
              backgroundColor: "#f87171",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default AppointmentForm;
