import http from "http";
import application from "./src/config/expressConfig.js";
import dotenv from "dotenv";

import { Server } from "socket.io";

dotenv.config();

const appServer = http.createServer(application);

const io = new Server(appServer, {
    cors: {
        origin: "*",
    },
});

io.on("connection", (socket) => {
    socket.on("newMessage", (data) => {
        socket.broadcast.emit("newMessageReceived", data);
    });
});

appServer.listen(process.env.PORT, process.env.SERVER, (error) => {
    if (!error) {
        console.log("Server is running on port: ", process.env.PORT);
    } else {
        console.log(error);
    }
});
