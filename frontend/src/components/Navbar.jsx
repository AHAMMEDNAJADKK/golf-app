import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={styles.nav}>
      <h2 style={styles.logo}>Golf App</h2>

      <div style={styles.links}>
        {!token ? (
          <>
            <Link to="/" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        ) : (
          <>
            {/* 👤 USER LINKS */}
            {!user?.isAdmin && (
              <>
                <Link to="/profile" style={styles.link}>Profile</Link>
                <Link to="/scores" style={styles.link}>Scores</Link>
                <Link to="/add-score" style={styles.link}>Add Score</Link>
                <Link to="/charity" style={styles.link}>Charity</Link>
              </>
            )}

            {/* 🛠 ADMIN LINKS */}
            {user?.isAdmin && (
              <>
                <Link to="/admin/users" style={styles.link}>Users</Link>
                <Link to="/admin/run-draw" style={styles.link}>Run Draw</Link>
                <Link to="/admin/results" style={styles.link}>Results</Link>
              </>
            )}

            <button onClick={logout} style={styles.logout}>
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    background: "#007bff",
    color: "white",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  logo: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "bold"
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "20px"
  },
  link: {
    color: "white",
    textDecoration: "none"
  },
  logout: {
    background: "red",
    color: "white",
    border: "none",
    padding: "6px 12px",
    borderRadius: "5px",
    cursor: "pointer"
  }
};