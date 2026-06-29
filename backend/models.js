const mongoose = require('mongoose');

const cardSchema = new mongoose.Schema({
  id: String,
  title: String,
  numbers: [String],
  orderType: {
    type: String,
    enum: ['Price Change', 'Pending Order', 'TOS Credit', 'Allotments'],
    detault: 'Allotments'
  },
  description: String,
  images: [String],
  order: Number
});

const listSchema = new mongoose.Schema({
  id: String,
  title: String,
  cards: [cardSchema],
  order: Number
});

const boardSchema = new mongoose.Schema({
  id: String,
  title: String,
  lists: [listSchema]
});

module.exports = mongoose.model('Board', boardSchema);