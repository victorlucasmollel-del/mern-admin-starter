import React from "react";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  return (
    <div style={styles.container}>
      <Sidebar />

      <div style={styles.content}>
        <h1>Dashboard</h1>
        <p>Welcome to Rent Yangu 🎉</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex"
  },
  content: {
    padding: "20px",
    flex: 1
  }
};

export default Dashboard;