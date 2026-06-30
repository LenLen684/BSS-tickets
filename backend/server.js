const mongoose = require('mongoose');
const cors = require('cors');
const express = require('express');
const routes = require('./routes')
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(routes)

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error(err));

app.listen(5000, () => console.log('Server running on port 5000'));