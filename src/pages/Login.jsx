import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!role || !email || !password) {
      alert("All fields are mandatory");
      return;
    }

    // Hidden email validation (no gmail mentioned in UI)
    if (!email.endsWith("@gmail.com")) {
      alert("Invalid email format");
      return;
    }

    if (role === "admin") {
      navigate("/admin");
    } else {
      navigate("/patient");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Doctor Appointment</h2>

        {/* Role Selection */}
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="">Select Role</option>
          <option value="patient">Patient</option>
          <option value="admin">Admin</option>
        </select>

        {/* Email */}
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Login Button */}
        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;
