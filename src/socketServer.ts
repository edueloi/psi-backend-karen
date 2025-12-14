import { Server } from "socket.io";
import http from "http";
import { app } from "./app.js";

const PORT = process.env.PORT ? Number(process.env.PORT) : 8484;

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// --- Sinalização WebRTC ---
io.on("connection", (socket) => {
  // Entrar em uma sala
  socket.on("join-room", (roomId) => {
    socket.join(roomId);
    socket.to(roomId).emit("user-joined", socket.id);
  });

  // Sinalização WebRTC (oferta, resposta, candidatos ICE)
  socket.on("signal", ({ roomId, data }) => {
    socket.to(roomId).emit("signal", { sender: socket.id, data });
  });

  // --- Lousa (Whiteboard) ---
  socket.on("whiteboard-draw", ({ roomId, draw }) => {
    socket.to(roomId).emit("whiteboard-draw", draw);
  });
  socket.on("whiteboard-clear", (roomId) => {
    socket.to(roomId).emit("whiteboard-clear");
  });

  // --- Sala de Espera ---
  socket.on("lobby-request", ({ roomId, user }) => {
    socket.to(roomId).emit("lobby-request", { user, socketId: socket.id });
  });
  socket.on("lobby-approve", ({ roomId, socketId }) => {
    io.to(socketId).emit("lobby-approved");
  });

  socket.on("disconnecting", () => {
    socket.rooms.forEach((roomId) => {
      socket.to(roomId).emit("user-left", socket.id);
    });
  });
});

server.listen(PORT, () => {
  console.log(`API + WebSocket running on http://localhost:${PORT}`);
});
