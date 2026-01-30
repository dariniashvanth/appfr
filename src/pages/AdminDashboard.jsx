import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function AdminDashboard() {
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  const menuItems = ["Hi Admin", "Doctors", "Appointments", "Logout"];

  // Fetch doctors from backend
  const fetchDoctors = async () => {
    try {
      const res = await fetch("http://localhost:5000/doctors");
      const data = await res.json();
      setDoctors(data);
    } catch (err) {
      console.error("Failed to fetch doctors:", err);
    }
  };

  // Fetch appointments from backend
  const fetchAppointments = async () => {
    try {
      const res = await fetch("http://localhost:5000/appointments");
      const data = await res.json();
      setAppointments(data);
      console.log("Fetched appointments:", data);
    } catch (err) {
      console.error("Failed to fetch appointments:", err);
    }
  };

  useEffect(() => {
    fetchDoctors();
    fetchAppointments();
  }, []);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <Sidebar menuItems={menuItems} />

      {/* Main Content */}
      <div style={{ flex: 1, padding: "20px", overflowY: "auto" }}>
        <h2>Hi Admin</h2>

        {/* Appointments */}
        <h3>Appointments</h3>
        <table border="1" cellPadding="5" style={{ width: "100%" }}>
          <thead>
            <tr>
              <th>Patient Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Health Issue</th>
              <th>Doctor Name</th>
              <th>Specialization</th>
              <th>Date</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length > 0 ? (
              appointments.map((app, index) => (
                <tr key={app._id || index}>
                  <td>{app.patientName}</td>
                  <td>{app.age}</td>
                  <td>{app.gender}</td>
                  <td>{app.healthIssue}</td>
                  <td>{app.doctorName}</td>
                  <td>{app.specialization}</td>
                  <td>{app.date}</td>
                  <td>{app.time}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={{ textAlign: "center" }}>
                  No appointments booked yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;
