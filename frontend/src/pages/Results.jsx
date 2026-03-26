import { useEffect, useState } from "react";
import axios from "axios";

export default function Results() {
  const [draws, setDraws] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/draw")
      .then(res => setDraws(res.data));
  }, []);

  return (
    <div className="card">
      <h2>Draw Results</h2>
      {draws.map(d => (
        <p key={d._id}>
          {d.drawNumbers.join(", ")}
        </p>
      ))}
    </div>
  );
}