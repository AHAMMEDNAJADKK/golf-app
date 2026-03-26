import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [draws, setDraws] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    getUsers();
    getDraws();
  }, []);

  const getUsers = async () => {
    const res = await axios.get("http://localhost:5000/api/admin/users", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setUsers(res.data);
  };

  const runDraw = async () => {
    await axios.post("http://localhost:5000/api/draw/run", {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert("Draw executed");
  };

  const getDraws = async () => {
    const res = await axios.get("http://localhost:5000/api/draw");
    setDraws(res.data);
  };

  return (
    <div className="container">
      <div className="card" style={{ width: "500px" }}>
        <h2>Admin Panel</h2>

        <button onClick={runDraw}>Run Draw</button>

        <h3>Users</h3>
        <ul>
          {users.map(u => (
            <li key={u._id}>{u.name} - {u.email}</li>
          ))}
        </ul>

        <h3>Draw Results</h3>
        <ul>
          {draws.map(d => (
            <li key={d._id}>
              {d.drawNumbers.join(", ")} | Jackpot: {d.jackpot}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}