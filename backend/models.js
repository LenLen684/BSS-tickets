const mongoose = require('mongoose');

const pictureSchema = new mongoose.Schema({
  path: String,
  fileName: String
})

const cardSchema = new mongoose.Schema({
  id: {type: String, required: true, unique: true},
  title: String,
  orderType: {
    type: String,
    enum: ['Price Change', 'Pending Order', 'TOS Credit', 'Allotments', 'Number Release', 'Other', 'Unable to Suspend/Resume', 'Missing Echarge'],
    detault: 'Allotments',
    required: true
  },
  description: String,
  images: {type: [mongoose.Schema.Types.ObjectId], ref: 'Picture'}
}, { timestamps: true });

const listSchema = new mongoose.Schema({
  id: {type: String, required: true, unique: true},
  title: String,
  cards: {type: [mongoose.Schema.Types.ObjectId], ref: 'Card'}
});

const boardSchema = new mongoose.Schema({
  id: {type: String, required: true, unique: true},
  title: String,
  lists: {type: [mongoose.Schema.Types.ObjectId], ref: 'List'}
});

const Picture = mongoose.model('Picture', pictureSchema);
const Card = mongoose.model('Card', cardSchema);
const List = mongoose.model('List', listSchema);

module.exports = {
  Picture,
  Card,
  List
}
