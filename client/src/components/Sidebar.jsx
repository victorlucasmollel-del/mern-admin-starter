import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>Rent Yangu</h2>

      <nav>
        <Link to="/dashboard" style={styles.link}>Dashboard</Link>
        <Link to="/roles" style={styles.link}>Roles</Link>
        <Link to="/users" style={styles.link}>Users</Link>
      </nav>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    height: "100vh",
    background: "#000",
    color: "#fff",
    padding: "20px",
    display: "flex",
    flexDirection: "column"
  },
  logo: {
    marginBottom: "30px"
  },
  link: {
    display: "block",
    color: "#fff",
    textDecoration: "none",
    marginBottom: "15px",
    fontSize: "16px"
  }
};

export default Sidebar;