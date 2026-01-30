import { useEffect, useState } from "react";
import API from "../api";

function Appointments() {
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async () => {
    try {
      const res = await API.get("/appointments");
      setAppointments(res.data);
    } catch (err) {
      console.error("Error fetching appointments:", err);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  if (appointments.length === 0) return <p>No appointments yet.</p>;

  return (
    <div className="appointments">
      <h3>Appointments</h3>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Health Issue</th>
            <th>Doctor</th>
            <th>Specialization</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((app) => (
            <tr key={app._id}>
              <td>{app.patientName}</td>
              <td>{app.age}</td>
              <td>{app.gender}</td>
              <td>{app.healthIssue}</td>
              <td>{app.doctorName}</td>
              <td>{app.specialization}</td>
              <td>{app.date}</td>
              <td>{app.time}</td>
              <td>{app.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Appointments;
