import axios from "axios";
import { toast } from "react-toastify";

export default function RunDraw() {
  const token = localStorage.getItem("token");

  const run = async () => {
    await axios.post("http://localhost:5000/api/draw/run", {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    toast.success("Draw executed 🎯");
  };

  return (
    <div className="card">
      <h2>Run Draw</h2>
      <button onClick={run}>Run Draw</button>
    </div>
  );
}