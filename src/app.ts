import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';
import 'dotenv/config';


const app = express();

//RUTAS 
import ordersRoutes from './routes/ordersRoutes'


app.use(cors());
app.use(express.json());

// RUTAS DE LAS ORDENES
app.use('/order', ordersRoutes);

// Crear servidor HTTP para socket.io
const server = http.createServer(app);

// Inicializar socket.io
const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST'],
    }
});

// Levantar servidor en puerto 3000
server.listen(3000, () => {
    console.log('Servidor corriendo en puerto 3000');
});
