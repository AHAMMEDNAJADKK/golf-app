import { useEffect, useState } from "react";
import axios from "axios";

export default function UserDashboard() {
  const [user, setUser] = useState({});
  const [scores, setScores] = useState([]);
  const [value, setValue] = useState("");

  const charities = [
    "Education Fund",
    "Health Support",
    "Food Donation",
    "Child Care"
  ];

  const token = localStorage.getItem("token");

  useEffect(() => {
    getProfile();
  }, []);

  const getProfile = async () => {
    const res = await axios.get("http://localhost:5000/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` }
    });

    setUser(res.data);
    setScores(res.data.scores || []);
  };

  const addScore = async () => {
    await axios.post(
      "http://localhost:5000/api/scores/add",
      { value },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    alert("Score added");
    getProfile();
  };

  return (
    <div className="container">
      <div className="card" style={{ width: "400px" }}>
        <h2>User Dashboard</h2>

        <p><b>Name:</b> {user.name}</p>
        <p><b>Subscription:</b> {user.isSubscribed ? "Active" : "Inactive"}</p>

        <h3>Scores</h3>
        <ul>
          {scores.map((s, i) => (
            <li key={i}>{s.value || s}</li>
          ))}
        </ul>

        <input
          type="number"
          placeholder="Add score"
          onChange={(e) => setValue(e.target.value)}
        />
        <button onClick={addScore}>Add Score</button>

        <h3>Select Charity</h3>
        {charities.map((c, i) => (
          <div key={i}>
            <input type="radio" name="charity" /> {c}
          </div>
        ))}
      </div>
    </div>
  );
}