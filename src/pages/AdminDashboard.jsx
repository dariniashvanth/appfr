import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { FaEdit, FaSave, FaTrash, FaPlus, FaSearch, FaChevronDown } from "react-icons/fa";

function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [editingAppointmentId, setEditingAppointmentId] = useState(null);
  const [editingDoctorId, setEditingDoctorId] = useState(null);
  const [newDoctorRow, setNewDoctorRow] = useState(false);

  const [appointmentForm, setAppointmentForm] = useState({
    patientName: "",
    doctorName: "",
    clinic: "",
    date: "",
    time: "",
    status: "Booked",
  });

  const [doctorForm, setDoctorForm] = useState({
    name: "",
    specialization: "",
    clinic: "",
    availableDays: "",
    availableTime: "",
  });

  const [openStatusId, setOpenStatusId] = useState(null);
  const [searchText, setSearchText] = useState("");

  const menuItems = ["Hi Admin", "Doctors", "Appointments", "Logout"];

  useEffect(() => {
    fetchDoctors();
    fetchAppointments();
  }, []);

  // ---------- FETCH ----------
  const fetchDoctors = async () => {
    const res = await fetch("https://mernappbr.onrender.com/doctors");
    setDoctors(await res.json());
  };

  const fetchAppointments = async () => {
    const res = await fetch("https://mernappbr.onrender.com/appointments");
    setAppointments(await res.json());
  };

  // ---------- DOCTOR CRUD ----------
  const saveDoctor = async (id) => {
    await fetch(`https://mernappbr.onrender.com/doctors/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(doctorForm),
    });
    setEditingDoctorId(null);
    setDoctorForm({ name: "", specialization: "", clinic: "", availableDays: "", availableTime: "" });
    fetchDoctors();
  };

  const addDoctor = async () => {
    await fetch("https://mernappbr.onrender.com/doctors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(doctorForm),
    });
    setNewDoctorRow(false);
    setDoctorForm({ name: "", specialization: "", clinic: "", availableDays: "", availableTime: "" });
    fetchDoctors();
  };

  const deleteDoctor = async (id) => {
    if (!window.confirm("Delete doctor?")) return;
    await fetch(`https://mernappbr.onrender.com/doctors/${id}`, { method: "DELETE" });
    fetchDoctors();
  };

  // ---------- APPOINTMENT CRUD ----------
  const saveAppointment = async (id) => {
    await fetch(`https://mernappbr.onrender.com/appointments/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(appointmentForm),
    });
    setEditingAppointmentId(null);
    fetchAppointments();
  };

  const deleteAppointment = async (id) => {
    if (!window.confirm("Delete appointment?")) return;
    await fetch(`https://mernappbr.onrender.com/appointments/${id}`, { method: "DELETE" });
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

    // Immediately update local state so UI reflects change
    setAppointments((prev) =>
      prev.map((a) => (a._id === id ? { ...a, status } : a))
    );

    setOpenStatusId(null);
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar menuItems={menuItems} />
      <div style={{ padding: 20, width: "100%" }}>
        {/* Hi Admin + Search */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ margin: 0 }}>Hi Admin</h2>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <input
              type="text"
              placeholder="Search..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ padding: "6px 10px", borderRadius: "6px", border: "1px solid #ccc", width: "250px" }}
            />
            <FaSearch color="#555" />
          </div>
        </div>

        {/* Appointments Table */}
        <h3>Appointments</h3>
        <table border="1" width="100%" cellPadding="6">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Clinic</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a._id} style={{ position: "relative" }}>
                <td>{editingAppointmentId === a._id ? <input value={appointmentForm.patientName} onChange={(e) => setAppointmentForm({ ...appointmentForm, patientName: e.target.value })} /> : a.patientName}</td>
                <td>{editingAppointmentId === a._id ? <input value={appointmentForm.doctorName} onChange={(e) => setAppointmentForm({ ...appointmentForm, doctorName: e.target.value })} /> : a.doctorName}</td>
                <td>{editingAppointmentId === a._id ? <input value={appointmentForm.clinic} onChange={(e) => setAppointmentForm({ ...appointmentForm, clinic: e.target.value })} /> : a.clinic}</td>
                <td>{editingAppointmentId === a._id ? <input type="date" value={appointmentForm.date} onChange={(e) => setAppointmentForm({ ...appointmentForm, date: e.target.value })} /> : a.date}</td>
                <td>{editingAppointmentId === a._id ? <input type="time" value={appointmentForm.time} onChange={(e) => setAppointmentForm({ ...appointmentForm, time: e.target.value })} /> : a.time}</td>

                {/* Status */}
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
                    <div style={{ position: "absolute", top: "100%", right: 0, background: "#fff", border: "1px solid #ccc", borderRadius: "6px", zIndex: 9999, minWidth: "100px" }}>
                      <div style={{ padding: "8px", color: "green", cursor: "pointer" }} onClick={() => updateStatus(a._id, "Booked")}>Booked</div>
                      <div style={{ padding: "8px", color: "red", cursor: "pointer" }} onClick={() => updateStatus(a._id, "Cancelled")}>Cancelled</div>
                    </div>
                  )}
                </td>

                {/* Actions */}
                <td>
                  {editingAppointmentId === a._id ? (
                    <button onClick={() => saveAppointment(a._id)}><FaSave /></button>
                  ) : (
                    <button onClick={() => { setEditingAppointmentId(a._id); setAppointmentForm({ patientName: a.patientName, doctorName: a.doctorName, clinic: a.clinic, date: a.date, time: a.time, status: a.status || "Booked" }); }}><FaEdit /></button>
                  )}
                  <button onClick={() => deleteAppointment(a._id)} style={{ marginLeft: 6 }}><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Doctors Section */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 30, marginBottom: 10 }}>
          <h3 style={{ margin: 0 }}>Doctors</h3>
          <button
            onClick={() => { setNewDoctorRow(true); setEditingDoctorId(null); setDoctorForm({ name: "", specialization: "", clinic: "", availableDays: "", availableTime: "" }); }}
            style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 14px", background: "#14b8a6", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}
          >
            <FaPlus /> Add Doctor
          </button>
        </div>

        <table border="1" width="100%" cellPadding="6">
          <thead>
            <tr>
              <th>Name</th>
              <th>Specialization</th>
              <th>Clinic</th>
              <th>Available Days</th>
              <th>Available Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {newDoctorRow && (
              <tr>
                <td><input onChange={(e) => setDoctorForm({ ...doctorForm, name: e.target.value })} /></td>
                <td><input onChange={(e) => setDoctorForm({ ...doctorForm, specialization: e.target.value })} /></td>
                <td><input onChange={(e) => setDoctorForm({ ...doctorForm, clinic: e.target.value })} /></td>
                <td><input onChange={(e) => setDoctorForm({ ...doctorForm, availableDays: e.target.value })} /></td>
                <td><input onChange={(e) => setDoctorForm({ ...doctorForm, availableTime: e.target.value })} /></td>
                <td><button onClick={addDoctor}><FaSave /></button></td>
              </tr>
            )}
            {doctors.map((d) => (
              <tr key={d._id}>
                <td>{editingDoctorId === d._id ? <input value={doctorForm.name} onChange={(e) => setDoctorForm({ ...doctorForm, name: e.target.value })} /> : d.name}</td>
                <td>{editingDoctorId === d._id ? <input value={doctorForm.specialization} onChange={(e) => setDoctorForm({ ...doctorForm, specialization: e.target.value })} /> : d.specialization}</td>
                <td>{editingDoctorId === d._id ? <input value={doctorForm.clinic} onChange={(e) => setDoctorForm({ ...doctorForm, clinic: e.target.value })} /> : d.clinic}</td>
                <td>{editingDoctorId === d._id ? <input value={doctorForm.availableDays} onChange={(e) => setDoctorForm({ ...doctorForm, availableDays: e.target.value })} /> : d.availableDays}</td>
                <td>{editingDoctorId === d._id ? <input value={doctorForm.availableTime} onChange={(e) => setDoctorForm({ ...doctorForm, availableTime: e.target.value })} /> : d.availableTime}</td>
                <td>
                  {editingDoctorId === d._id ? (
                    <button onClick={() => saveDoctor(d._id)}><FaSave /></button>
                  ) : (
                    <button onClick={() => { setEditingDoctorId(d._id); setDoctorForm(d); }}><FaEdit /></button>
                  )}
                  <button onClick={() => deleteDoctor(d._id)} style={{ marginLeft: 6 }}><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;
