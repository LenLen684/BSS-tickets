const mongoose = require('mongoose');
const cors = require('cors');
const express = require('express');
const routes = require('./routes')

const http = require('http');
const { WebSocketServer } = require('ws');

require('dotenv').config();

let key = 'start'
const app = express();
app.use(cors());
app.use(express.json());
app.use(routes)

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error(err));


const server = http.createServer(app);

const wss = new WebSocketServer({ server });
wss.on('connection', (ws, req) => {
  ws.on('message', (message) => {
    console.log(`Received message: ${message}`);
    if (message == key){
      ws.send('true')
    } else {
      ws.send(`${key}`);
    }
  });

  // Handle client disconnection
  ws.on('close', () => {
    console.log('Client has disconnected');
  });
});

server.listen(5000, () => console.log('Server running on port 5000'));