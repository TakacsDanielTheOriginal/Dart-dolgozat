import express from "express";
import bcrypt from "bcrypt";
import db, { createUser, getUserByEmail } from "../data/db.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  const { email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);

  try {
    const result = createUser(email, hash); 
    res.json({ userId: result.lastInsertRowid });
  } catch (err) {
    res.status(400).send("User already exists!");
  }
});


router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = getUserByEmail(email);
  if (!user) {
    return res.status(400).send("Invalid credentials!");
  }
  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) {
    return res.status(400).send("Invalid credentials!");
  }
  res.json({ userId: user.id });
});

export default router;
