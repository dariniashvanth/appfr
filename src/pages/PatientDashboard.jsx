import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Doctorcard from "../components/Doctorcard";

function PatientDashboard() {
  const [doctors] = useState([
    { _id: 1, name: "Ria", specialization: "General Medicine", image: "/dr2.png", clinic: "Clinic A" },
    { _id: 2, name: "John", specialization: "Cardiology", image: "/dr.png", clinic: "Clinic B" },
    { _id: 3, name: "Maria", specialization: "Dermatology", image: "/dr7.png", clinic: "Clinic C" },
    { _id: 4, name: "Alex", specialization: "Pediatrics", image: "/dr4.png", clinic: "Clinic D" },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const [appointments, setAppointments] = useState([]);

  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [healthIssue, setHealthIssue] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const menuItems = ["Home", "Profile", "Logout"];

  // Fetch appointments from backend on load
  const fetchAppointments = async () => {
    try {
      const res = await fetch("http://localhost:5000/appointments");
      const data = await res.json();
      setAppointments(data);
    } catch (err) {
      console.error("Failed to fetch appointments:", err);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleBookClick = (doctor) => {
    setSelectedDoctor(doctor);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedDoctor(null);
    // reset form fields
    setPatientName("");
    setAge("");
    setGender("");
    setHealthIssue("");
    setDate("");
    setTime("");
  };

  const handleBookAppointment = async () => {
    if (!patientName || !age || !gender || !healthIssue || !date || !time) {
      alert("Please fill all fields");
      return;
    }

    const newAppointment = {
      patientName,
      age,
      gender,
      healthIssue,
      doctorName: selectedDoctor.name,
      specialization: selectedDoctor.specialization,
      date,
      time,
    };

    try {
      // Send to backend
      const res = await fetch("http://localhost:5000/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAppointment),
      });
      const data = await res.json();

      // Update local state immediately
      setAppointments([...appointments, data]);

      handleCloseForm();
      alert("Appointment booked successfully!");
    } catch (err) {
      console.error("Failed to book appointment:", err);
      alert("Failed to book appointment");
    }
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <Sidebar menuItems={menuItems} />

      {/* Main Content */}
      <div className="dashboard-content">
        <Navbar onNewAppointment={() => alert("New Appointment clicked")} />

        {/* Doctor Cards */}
        <div className="doctor-cards-row">
          {doctors.map((doctor) => (
            <Doctorcard
              key={doctor._id}
              doctor={doctor}
              onBook={() => handleBookClick(doctor)}
            />
          ))}
        </div>

        {/* Appointment Modal */}
        {showForm && selectedDoctor && (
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
                background: "white",
                padding: "20px",
                borderRadius: "12px",
                width: "350px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                position: "relative",
              }}
            >
              <h3>Book Appointment</h3>
              <p><strong>Doctor:</strong> {selectedDoctor.name}</p>
              <p><strong>Specialization:</strong> {selectedDoctor.specialization}</p>

              <input
                type="text"
                placeholder="Patient Name"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                style={{ width: "100%", margin: "5px 0", padding: "8px" }}
              />
              <input
                type="number"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                style={{ width: "100%", margin: "5px 0", padding: "8px" }}
              />
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                style={{ width: "100%", margin: "5px 0", padding: "8px" }}
              >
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
                style={{ width: "100%", margin: "5px 0", padding: "8px" }}
              />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                style={{ width: "100%", margin: "5px 0", padding: "8px" }}
              />
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                style={{ width: "100%", margin: "5px 0", padding: "8px" }}
              />

              <button
                style={{
                  width: "100%",
                  marginTop: "10px",
                  padding: "10px",
                  background: "#10b981",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
                onClick={handleBookAppointment}
              >
                Book Appointment
              </button>

              <button
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "12px",
                  background: "transparent",
                  border: "none",
                  fontSize: "18px",
                  cursor: "pointer",
                }}
                onClick={handleCloseForm}
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* Upcoming Appointments Table */}
        <h3 style={{ marginTop: "30px" }}>Upcoming Appointments</h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Specialization</th>
              <th>Time Slots</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a, index) => (
              <tr key={index}>
                <td>{a.patientName}</td>
                <td>{a.specialization}</td>
                <td>{a.time}</td>
                <td>
                  <button
                    style={{
                      padding: "5px 10px",
                      background: "#2563eb",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                    }}
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PatientDashboard;
