import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

// Auth
import Login from "./pages/Login";
import Register from "./pages/Register";

// User pages
import Profile from "./pages/Profile";
import Scores from "./pages/Scores";
import AddScore from "./pages/AddScore";
import Charity from "./pages/Charity";

// Admin pages
import AdminUsers from "./pages/AdminUsers";
import RunDraw from "./pages/RunDraw";
import Results from "./pages/Results";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    
    <BrowserRouter>

      <Navbar />
      <ToastContainer position="top-right" autoClose={2000} />

      <div style={{ marginTop: "80px", padding: "20px" }}>
        <Routes>
          {/* Auth */}
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* User */}
          <Route path="/profile" element={<Profile />} />
          <Route path="/scores" element={<Scores />} />
          <Route path="/add-score" element={<AddScore />} />
          <Route path="/charity" element={<Charity />} />

          {/* Admin */}
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/run-draw" element={<RunDraw />} />
          <Route path="/admin/results" element={<Results />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}