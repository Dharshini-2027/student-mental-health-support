const express = require("express");
const cors = require("cors");
const crypto = require("crypto");

const app = express();
app.use(cors());
app.use(express.json());

// ---- Demo storage: in memory only (data is lost when the server restarts).
// Replace with Firebase / MongoDB later, as planned in the SIH slides.
const users = new Map();
const hashPassword = (password, salt) =>
  crypto.scryptSync(password, salt, 64).toString("hex");

app.post("/api/register", (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password)
    return res.status(400).json({ error: "All fields are required" });
  const key = username.toLowerCase();
  if (users.has(key))
    return res.status(409).json({ error: "Username already exists" });
  const salt = crypto.randomBytes(16).toString("hex");
  users.set(key, { username, email, salt, hash: hashPassword(password, salt) });
  res.json({ status: "registered" });
});

app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.get((username || "").toLowerCase());
  const ok =
    user &&
    crypto.timingSafeEqual(
      Buffer.from(hashPassword(password || "", user.salt)),
      Buffer.from(user.hash)
    );
  if (!ok) return res.status(401).json({ error: "Invalid username or password" });
  res.json({ status: "logged in", username: user.username });
});

app.post("/api/chat", (req, res) => {
  // Placeholder reply. Connect Rasa / Google NLP here later.
  res.json({
    reply: `I hear you. You said: "${req.body.message}". Would you like to tell me more?`,
  });
});

app.post("/api/phq-result", (req, res) => {
  console.log("PHQ-9 result:", req.body);
  res.json({ status: "saved" });
});

app.post("/api/stress-test", (req, res) => {
  console.log("Stress test result:", req.body);
  res.json({ status: "saved" });
});

app.post("/api/appointment", (req, res) => {
  console.log("Appointment request:", req.body);
  res.json({ status: "booked" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port " + PORT));
