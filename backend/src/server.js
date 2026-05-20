import http from "http";
import { Server } from "socket.io";
import { createApp } from "./app.js";
import { env } from "./config/env.js";

const server = http.createServer();
const io = new Server(server, {
  cors: { origin: env.clientUrl, credentials: true }
});

const app = createApp(io);
server.on("request", app);

io.on("connection", (socket) => {
  socket.emit("connected", { socketId: socket.id });
});

server.listen(env.port, () => {
  console.log(`CallFlow API running on port ${env.port}`);
});
