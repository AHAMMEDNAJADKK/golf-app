import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false); // ✅ NEW

  const register = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
        isAdmin // ✅ send role
      });

      alert(res.data.msg);

    } catch (err) {
      console.log(err.response?.data);
      alert(err.response?.data?.msg || "Registration failed");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Register</h2>

        <input
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* 🔥 ROLE SELECTION */}
        <div style={{ marginTop: "10px" }}>
          <h4>Select Role</h4>

          <label>
            <input
              type="radio"
              name="role"
              checked={!isAdmin}
              onChange={() => setIsAdmin(false)}
            />
            User
          </label>

          <label style={{ marginLeft: "15px" }}>
            <input
              type="radio"
              name="role"
              checked={isAdmin}
              onChange={() => setIsAdmin(true)}
            />
            Admin
          </label>
        </div>

        <button style={{ marginTop: "10px" }} onClick={register}>
          Register
        </button>

        <p>
          Already have account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}