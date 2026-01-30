import { useEffect, useState } from "react";
import API from "../api";
import BookAppointment from "./BookAppointment";

function DoctorList({ admin }) {
  const [doctors, setDoctors] = useState([]);
  const [name, setName] = useState("");

  const fetchDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data);
    } catch (err) {
      console.error("Error fetching doctors:", err);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const addDoctor = async () => {
    if (!name) return alert("Enter doctor name");
    try {
      await API.post("/doctors", { name });
      setName("");
      fetchDoctors(); // update list without reload
    } catch (err) {
      console.error("Error adding doctor:", err);
    }
  };

  return (
    <div>
      <h3>Doctors</h3>

      {admin && (
        <div>
          <input
            placeholder="Doctor name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button onClick={addDoctor}>Add Doctor</button>
        </div>
      )}

      {doctors.map((doc) => (
        <div key={doc._id}>
          <p>{doc.name}</p>
          {!admin && <BookAppointment doctor={doc} />}
        </div>
      ))}
    </div>
  );
}

export default DoctorList;
