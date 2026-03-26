import { useState } from "react";
import axios from "axios";

export default function AddScore() {
  const [value, setValue] = useState("");
  const token = localStorage.getItem("token");

  const addScore = async () => {
    await axios.post(
      "http://localhost:5000/api/scores/add",
      { value },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    alert("Score added");
  };

  return (
    <div className="card">
      <h2>Add Score</h2>
      <input onChange={(e) => setValue(e.target.value)} />
      <button onClick={addScore}>Add</button>
    </div>
  );
}