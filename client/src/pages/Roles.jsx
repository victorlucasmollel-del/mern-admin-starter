import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function Roles() {
  const [roles, setRoles] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    const res = await axios.get("http://localhost:8000/api/roles");
    setRoles(res.data);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name) return alert("Enter role");

    await axios.post("http://localhost:8000/api/roles", { name });
    setName("");
    fetchRoles();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete role?")) return;
    await axios.delete(`http://localhost:8000/api/roles/${id}`);
    fetchRoles();
  };

  return (
    <div style={styles.container}>
      <Sidebar />

      <div style={styles.content}>
        <h1>Roles</h1>

        <div style={styles.card}>
          <form onSubmit={handleAdd} style={styles.form}>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Role name" style={styles.input} />
            <button style={styles.button}>Add Role</button>
          </form>
        </div>

        <div style={styles.card}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Role Name</th>
                <th style={styles.th}>Action</th>
              </tr>
            </thead>

            <tbody>
              {roles.map(role => (
                <tr key={role._id} style={styles.row}>
                  <td style={styles.td}>{role.name}</td>
                  <td style={styles.td}>
                    <button onClick={() => handleDelete(role._id)} style={styles.deleteBtn}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", background: "#f6f8fb", minHeight: "100vh" },
  content: { padding: "30px", flex: 1 },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    marginBottom: "20px"
  },

  form: { display: "flex", gap: "10px" },
  input: { padding: "10px", border: "1px solid #ddd", borderRadius: "8px", flex: 1 },

  button: { background: "#000", color: "#fff", padding: "10px", border: "none", borderRadius: "8px" },

  table: { width: "100%", borderCollapse: "separate", borderSpacing: "0 10px" },
  th: { textAlign: "left", padding: "10px", color: "#555" },
  td: { padding: "12px" },

  row: { background: "#fff", boxShadow: "0 2px 5px rgba(0,0,0,0.03)" },

  deleteBtn: { background: "red", color: "#fff", padding: "6px 10px", border: "none", borderRadius: "6px" }
};

export default Roles;