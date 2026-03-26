import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get("http://localhost:5000/api/admin/users", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setUsers(res.data));
  }, []);

  return (
    <div className="card">
      <h2>Users</h2>
      {users.map(u => (
        <p key={u._id}>{u.name} - {u.email}</p>
      ))}
    </div>
  );
}