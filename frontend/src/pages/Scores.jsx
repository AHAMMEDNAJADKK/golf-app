import { useEffect, useState } from "react";
import axios from "axios";

export default function Scores() {
  const [scores, setScores] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get("http://localhost:5000/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setScores(res.data.scores || []));
  }, []);

  return (
    <div className="card">
      <h2>Score List</h2>
      <ul>
        {scores.map((s, i) => (
          <li key={i}>{s.value || s}</li>
        ))}
      </ul>
    </div>
  );
}