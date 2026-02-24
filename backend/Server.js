const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

dotenv.config();

const app = express();
const server = http.createServer(app); // 🔥 important for socket

// ================= SOCKET.IO =================
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST", "PUT"],
  },
});

// Store online users (userId → socketId)
const onlineUsers = new Map();

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Register logged-in user
  socket.on("registerUser", (userId) => {
    onlineUsers.set(userId, socket.id);
    console.log("User registered for notifications:", userId);
  });

  socket.on("disconnect", () => {
    for (let [userId, socketId] of onlineUsers.entries()) {
      if (socketId === socket.id) {
        onlineUsers.delete(userId);
        break;
      }
    }
    console.log("User disconnected:", socket.id);
  });
});

// Make io accessible in controllers
app.set("io", io);
app.set("onlineUsers", onlineUsers);

// ================= MIDDLEWARE =================
app.use(cors({ origin: "*" }));
app.use(express.json());

// ================= DATABASE =================
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => {
    console.error("MongoDB Connection Error ❌");
    console.error(err.message);
    process.exit(1);
  });

// ================= ROUTES =================
app.use("/api/reviews", require("./routes/reviewRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/swaps", require("./routes/swapRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

// Optional health check
app.get("/", (req, res) => {
  res.send("SkillSwap API Running 🚀");
});

// ================= SERVER =================
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});