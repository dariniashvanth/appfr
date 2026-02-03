import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Doctorcard from "../components/Doctorcard";
import { FaEdit, FaChevronDown } from "react-icons/fa";

function PatientDashboard() {
  const [doctors] = useState([
    { _id: 1, name: "Ria", specialization: "General Medicine", image: "/dr2.png", clinic: "Clinic A" },
    { _id: 2, name: "John", specialization: "Cardiology", image: "/dr.png", clinic: "Clinic B" },
    { _id: 3, name: "Maria", specialization: "Dermatology", image: "/dr7.png", clinic: "Clinic C" },
    { _id: 4, name: "Alex", specialization: "Pediatrics", image: "/dr4.png", clinic: "Clinic D" },
  ]);

  const [appointments, setAppointments] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ date: "", time: "" });
  const [openStatusId, setOpenStatusId] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [healthIssue, setHealthIssue] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const menuItems = ["Home", "Profile", "Logout"];

  // ---------- FETCH ----------
  const fetchAppointments = async () => {
    const res = await fetch("https://mernappbr.onrender.com/appointments");
    setAppointments(await res.json());
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // ---------- SAVE DATE/TIME ----------
  const saveEdit = async (id) => {
    const appointmentToUpdate = appointments.find(a => a._id === id);
    const updatedAppointment = {
      ...appointmentToUpdate,
      date: editForm.date,
      time: editForm.time,
    };

    await fetch(`https://mernappbr.onrender.com/appointments/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedAppointment),
    });

    setEditingId(null);
    fetchAppointments();
  };

  // ---------- UPDATE STATUS ----------
  const updateStatus = async (id, status) => {
    const appointmentToUpdate = appointments.find(a => a._id === id);
    const updatedAppointment = { ...appointmentToUpdate, status };

    await fetch(`https://mernappbr.onrender.com/appointments/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedAppointment),
    });

    // Immediately update local state
    setAppointments(prev =>
      prev.map(a => (a._id === id ? { ...a, status } : a))
    );

    setOpenStatusId(null);
  };

  // ---------- BOOK ----------
  const handleBookClick = (doctor) => {
    setSelectedDoctor(doctor);
    setShowForm(true);
    setPatientName(""); setAge(""); setGender(""); setHealthIssue(""); setDate(""); setTime("");
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedDoctor(null);
    setPatientName(""); setAge(""); setGender(""); setHealthIssue(""); setDate(""); setTime("");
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
      clinic: selectedDoctor.clinic,
      date,
      time,
      status: "Booked",
    };

    try {
      const res = await fetch("https://mernappbr.onrender.com/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAppointment),
      });
      const data = await res.json();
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
      <Sidebar menuItems={menuItems} />
      <div className="dashboard-content">
        <Navbar />

        {/* DOCTOR CARDS */}
        <div className="doctor-cards-row">
          {doctors.map((doctor) => (
            <Doctorcard key={doctor._id} doctor={doctor} onBook={() => handleBookClick(doctor)} />
          ))}
        </div>

        {/* UPCOMING APPOINTMENTS */}
        <h3 style={{ marginTop: "30px" }}>Upcoming Appointments</h3>

        <table border="1" width="100%" cellPadding="6">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Clinic</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a._id} style={{ position: "relative" }}>
                <td>{a.patientName}</td>
                <td>{a.doctorName}</td>
                <td>{a.clinic}</td>

                {/* DATE */}
                <td style={{ position: "relative" }}>
                  {editingId === a._id ? (
                    <input
                      type="date"
                      value={editForm.date}
                      onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                      onBlur={() => saveEdit(a._id)}
                      style={{ width: "100%" }}
                    />
                  ) : (
                    <>
                      {a.date}
                      <FaEdit
                        size={12}
                        color="#c4c4c4"
                        style={{ position: "absolute", top: 2, right: 2, cursor: "pointer" }}
                        onClick={() => {
                          setEditingId(a._id);
                          setEditForm({ date: a.date, time: a.time });
                        }}
                      />
                    </>
                  )}
                </td>

                {/* TIME */}
                <td style={{ position: "relative" }}>
                  {editingId === a._id ? (
                    <input
                      type="time"
                      value={editForm.time}
                      onChange={(e) => setEditForm({ ...editForm, time: e.target.value })}
                      onBlur={() => saveEdit(a._id)}
                      style={{ width: "100%" }}
                    />
                  ) : (
                    <>
                      {a.time}
                      <FaEdit
                        size={12}
                        color="#c4c4c4"
                        style={{ position: "absolute", top: 2, right: 2, cursor: "pointer" }}
                        onClick={() => {
                          setEditingId(a._id);
                          setEditForm({ date: a.date, time: a.time });
                        }}
                      />
                    </>
                  )}
                </td>

                {/* STATUS */}
                <td style={{ position: "relative" }}>
                  <span
                    style={{ color: a.status === "Cancelled" ? "red" : "green", fontWeight: "bold", marginRight: 6, cursor: "pointer" }}
                    onClick={() => setOpenStatusId(openStatusId === a._id ? null : a._id)}
                  >
                    {a.status || "Booked"}
                  </span>
                  <FaChevronDown
                    style={{ cursor: "pointer" }}
                    onClick={() => setOpenStatusId(openStatusId === a._id ? null : a._id)}
                  />
                  {openStatusId === a._id && (
                    <div
                      style={{
                        position: "absolute",
                        top: "100%",
                        right: 0,
                        background: "#fff",
                        border: "1px solid #ccc",
                        borderRadius: "6px",
                        zIndex: 9999,
                        minWidth: "100px",
                      }}
                    >
                      <div style={{ padding: "8px", color: "green", cursor: "pointer" }} onClick={() => updateStatus(a._id, "Booked")}>
                        Booked
                      </div>
                      <div style={{ padding: "8px", color: "red", cursor: "pointer" }} onClick={() => updateStatus(a._id, "Cancelled")}>
                        Cancelled
                      </div>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* BOOK MODAL (unchanged) */}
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

              <input placeholder="Patient Name" value={patientName} onChange={(e) => setPatientName(e.target.value)} style={{ width: "100%", margin: "5px 0", padding: "8px" }} />
              <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} style={{ width: "100%", margin: "5px 0", padding: "8px" }} />
              <select value={gender} onChange={(e) => setGender(e.target.value)} style={{ width: "100%", margin: "5px 0", padding: "8px" }}>
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
              <input placeholder="Health Issue" value={healthIssue} onChange={(e) => setHealthIssue(e.target.value)} style={{ width: "100%", margin: "5px 0", padding: "8px" }} />
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ width: "100%", margin: "5px 0", padding: "8px" }} />
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)} style={{ width: "100%", margin: "5px 0", padding: "8px" }} />

              <button onClick={handleBookAppointment} style={{ width: "100%", marginTop: "10px", padding: "10px", background: "#10b981", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}>Confirm Booking</button>

              <button onClick={handleCloseForm} style={{ position: "absolute", top: "10px", right: "12px", background: "transparent", border: "none", fontSize: "18px", cursor: "pointer" }}>×</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PatientDashboard;
