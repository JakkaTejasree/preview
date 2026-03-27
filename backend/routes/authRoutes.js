import express from "express";
import users from "../data/users.js";

const router = express.Router();
router.post("/signup", (req, res) => {
  const user = req.body;

  const existingUser = users.find(
    (u) => u.email === user.email
  );

  if (existingUser) {
    return res.status(400).json({
      message: "User already exists"
    });
  }
  users.push(user);
  res.json({
    message: "User registered successfully",
    user
  });
});

router.post("/signin", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials"
    });
  }

  res.json({
    message: "Login successful",
    user
  });
});

export default router;