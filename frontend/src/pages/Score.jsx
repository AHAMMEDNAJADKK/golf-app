import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Score() {
  const [value, setValue] = useState("");

  const addScore = async () => {
    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/scores/add",
      { value },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    toast.success("Score added ✅");
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Add Score</h2>

        <input type="number" placeholder="Enter score" onChange={e => setValue(e.target.value)} />

        <button onClick={addScore}>Add Score</button>
      </div>
    </div>
  );
}