const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  department: {
    type: String,
    enum: ['CSC', 'BSS', 'RSS'],
    required: true
  },
})

const commentSchema = new mongoose.Schema({
  text: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true })

const pictureSchema = new mongoose.Schema({
  path: String,
  fileName: String
})

const cardSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: String,
  orderType: {
    type: String,
    enum: ['Price Change', 'Pending Order', 'TOS Credit', 'Allotments', 'Number Release', 'Other', 'Unable to Suspend/Resume', 'Missing Echarge', 'Other'],
    default: 'Pending Order',
    required: true
  },
  description: String,
  images: { type: [mongoose.Schema.Types.ObjectId], ref: 'Picture' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
  comments: { type: [mongoose.Schema.Types.ObjectId], ref: 'Comment', default: []},
}, { timestamps: true });

const listSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: String,
  cards: { type: [mongoose.Schema.Types.ObjectId], ref: 'Card' }
});

const boardSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: String,
  lists: { type: [mongoose.Schema.Types.ObjectId], ref: 'List' }
});



const Picture = mongoose.model('Picture', pictureSchema);
const Card = mongoose.model('Card', cardSchema);
const List = mongoose.model('List', listSchema);
const User = mongoose.model('User', userSchema);
const Comment = mongoose.model('Comment', commentSchema);

module.exports = {
  Picture,
  Card,
  List,
  User,
  Comment
}
