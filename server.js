const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const SECRET_KEY = "secret123";

// Hard-coded user
const user = {
  email: "john@example.com",
  password: "123456",
  name: "John Doe"
};

app.post("/login", (req, res) => {
  const { email, password } = req.body;
  console.log("Login attempt:", { email, password });

  if (email === user.email && password === user.password) {
    const token = jwt.sign({ email: user.email, name: user.name }, SECRET_KEY, { expiresIn: "1h" });
    return res.json({ token });
  } else {
    console.log("Failed login attempt");
    return res.status(401).json({ message: "Invalid email or password" });
  }
});


// Profile endpoint (protected)
app.get("/profile", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    res.json({ email: decoded.email, name: decoded.name });
  } catch {
    res.status(403).json({ message: "Invalid token" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

