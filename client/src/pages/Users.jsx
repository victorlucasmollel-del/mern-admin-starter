import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function Users() {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    password: "",
    role: ""
  });

  useEffect(() => {
    fetchUsers();
    fetchRoles();
  }, []);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:8000/api/users");
    setUsers(res.data);
  };

  const fetchRoles = async () => {
    const res = await axios.get("http://localhost:8000/api/roles");
    setRoles(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddOrUpdate = async (e) => {
    e.preventDefault();

    const { fullName, phone, password, role } = form;

    if (!fullName || !phone || !role) {
      return alert("All fields are required");
    }

    try {
      if (editingId) {
        await axios.put(`http://localhost:8000/api/users/${editingId}`, {
          fullName,
          phone,
          role
        });
        alert("User updated");
      } else {
        if (!password) return alert("Password required");

        await axios.post("http://localhost:8000/api/users", form);
        alert("User added");
      }

      setForm({
        fullName: "",
        phone: "",
        password: "",
        role: ""
      });

      setEditingId(null);
      fetchUsers();

    } catch (error) {
      alert(error.response?.data?.message || "Error");
    }
  };

  const handleEdit = (user) => {
    setForm({
      fullName: user.fullName,
      phone: user.phone,
      password: "",
      role: user.role?._id
    });
    setEditingId(user._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete user?")) return;
    await axios.delete(`http://localhost:8000/api/users/${id}`);
    fetchUsers();
  };

  return (
    <div style={styles.container}>
      <Sidebar />

      <div style={styles.content}>
        <h1>Users</h1>

        {/* CARD FORM */}
        <div style={styles.card}>
          <h3>Add / Edit User</h3>

          <form onSubmit={handleAddOrUpdate} style={styles.form}>
            <input name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} style={styles.input} />
            <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} style={styles.input} />

            {!editingId && (
              <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} style={styles.input} />
            )}

            <select name="role" value={form.role} onChange={handleChange} style={styles.input}>
              <option value="">Select Role</option>
              {roles.map(r => <option key={r._id} value={r._id}>{r.name}</option>)}
            </select>

            <button style={styles.button}>
              {editingId ? "Update User" : "Add User"}
            </button>
          </form>
        </div>

        {/* CARD TABLE */}
        <div style={styles.card}>
          <h3>Users List</h3>

          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Phone</th>
                <th style={styles.th}>Role</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map(user => (
                <tr key={user._id} style={styles.row}>
                  <td style={styles.td}>{user.fullName}</td>
                  <td style={styles.td}>{user.phone}</td>
                  <td style={styles.td}>{user.role?.name}</td>
                  <td style={styles.td}>
                    <button onClick={() => handleEdit(user)} style={styles.editBtn}>Edit</button>
                    <button onClick={() => handleDelete(user._id)} style={styles.deleteBtn}>Delete</button>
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

  form: { display: "grid", gap: "10px", maxWidth: "400px" },
  input: { padding: "12px", border: "1px solid #ddd", borderRadius: "8px" },

  button: {
    padding: "12px",
    background: "#000",
    color: "#fff",
    border: "none",
    borderRadius: "8px"
  },

  table: { width: "100%", borderCollapse: "separate", borderSpacing: "0 10px" },
  th: { textAlign: "left", padding: "10px", color: "#555" },
  td: { padding: "12px" },

  row: { background: "#fff", boxShadow: "0 2px 5px rgba(0,0,0,0.03)" },

  editBtn: { marginRight: "10px", background: "#000", color: "#fff", padding: "6px 10px", border: "none", borderRadius: "6px" },
  deleteBtn: { background: "red", color: "#fff", padding: "6px 10px", border: "none", borderRadius: "6px" }
};

export default Users;