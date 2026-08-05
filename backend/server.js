const mongoose = require('mongoose');
const cors = require('cors');
const express = require('express');
const routes = require('./routes')
const path = require('path');
const cookieParser = require('cookie-parser');

const { WebSocketServer } = require('ws');

require('dotenv').config();

let key = 'start'
const app = express();
app.use(cors({
  origin: process.env.FRONTEND_ORIGIN,
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use(routes)

app.use('/getPicture', express.static(path.join(__dirname, '../img_storage')))

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error(err));

const server = app.listen(5000, '127.0.0.1', () => console.log('Server running on port 5000'));

const wss = new WebSocketServer({ host: '0.0.0.0', port: 5001 });
wss.on('connection', (ws) => {
  console.log('Connected')

  ws.on('message', (message) => {
    console.log(`Received message: ${message}`);
    if (message == key){
      ws.send('true')
    } else {
      key = message
      wss.clients.forEach((client) => {
        // if (client !== ws && client.readystate === WebSocket.OPEN){
          client.send(`${key}`)
        // }
      })
      // ws.send('true');
    }
  });

  // Handle client disconnection
  ws.on('close', () => {
    console.log('Client has disconnected');
  });
  ws.on('error', (err) => console.error('Socket error:', err));

});

