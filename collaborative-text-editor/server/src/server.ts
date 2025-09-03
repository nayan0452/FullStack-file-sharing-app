import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import { json } from 'body-parser';
import cors from 'cors';
import authRoutes from './routes/index';
import { connectToDatabase } from './database'; // Assume you have a database connection module

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:3000",
        methods: ["GET", "POST"]
    }
});

app.use(cors());
app.use(json());
app.use('/api', authRoutes);

// WebSocket setup for real-time collaboration
io.on('connection', (socket) => {
    console.log('A user connected');

    socket.on('documentUpdate', (data) => {
        socket.broadcast.emit('documentUpdate', data);
    });

    socket.on('disconnect', () => {
        console.log('A user disconnected');
    });
});

// Connect to the database
connectToDatabase()
    .then(() => {
        const PORT = process.env.PORT || 5000;
        server.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Database connection failed:', error);
    });