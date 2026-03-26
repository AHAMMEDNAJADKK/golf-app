import axios from "axios";

export default function Draw() {

  const runDraw = async () => {
    const token = localStorage.getItem("token");

    const res = await axios.post(
      "http://localhost:5000/api/draw/run",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    console.log(res.data);
    alert("Draw executed");
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Run Draw</h2>

        <button onClick={runDraw}>Run Draw</button>
      </div>
    </div>
  );
}