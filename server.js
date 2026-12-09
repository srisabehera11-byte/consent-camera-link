const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const crypto = require("crypto");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

const sessions = new Map();

io.on("connection", (socket) => {
  socket.on("create-session", () => {
    const room = crypto.randomBytes(6).toString("hex");
    sessions.set(room, { host: socket.id });
    socket.join(room);
    socket.emit("session-created", { room });
  });

  socket.on("join-session", ({ room }) => {
    const session = sessions.get(room);
    if (!session || !session.host) {
      socket.emit("session-error", "This session link is invalid or has expired.");
      return;
    }
    socket.join(room);
    socket.data.room = room;
    socket.data.role = "guest";
    io.to(session.host).emit("guest-joined");
    socket.emit("joined-session");
  });

  socket.on("signal", ({ room, data }) => {
    if (!sessions.has(room)) return;
    socket.to(room).emit("signal", data);
  });

  socket.on("end-session", ({ room }) => {
    if (!room) return;
    io.to(room).emit("session-ended");
    sessions.delete(room);
  });

  socket.on("disconnect", () => {
    for (const [room, session] of sessions.entries()) {
      if (session.host === socket.id) {
        io.to(room).emit("session-ended");
        sessions.delete(room);
      }
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Consent Camera Link running on port ${PORT}`));
