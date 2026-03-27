const express = require("express");
const router = express.Router();

const {
  createUser,
  getUsers,
  updateUser,
  deleteUser,
  loginUser
} = require("../controllers/userController");

// Create
router.post("/", createUser);

// Read
router.get("/", getUsers);

// Update
router.put("/:id", updateUser);

// Delete
router.delete("/:id", deleteUser);

// Login
router.post("/login", loginUser);

module.exports = router;