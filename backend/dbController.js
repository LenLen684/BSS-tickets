
// Model imports
const { Picture, Card, List, User, Comment } = require("./models")


exports.createList = async (req, res) => {
  try {
    const newList = new List(req.body);
    await newList.save();
    res.status(201).json(newList);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.createCard = async (req, res) => {
  try {
    console.log(req.user.username)
    let newCard = new Card(req.body);
    const user = await User.findOne({ username: req.user.username })
    newCard.user = user._id
    console.log(user._id)
    console.log(newCard)
    await newCard.save();
    res.status(201).json(newCard);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getAllLists = async (req, res) => {
  try {
    const items = await List.find()
      .populate({ path: 'cards', populate: ['images', 'user'] }) 
      .sort({ id: 1 })
      ;
    let results = []
    // items.forEach(element => {
    //   console.log(element)
    // });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getJustLists = async (req, res) => {
  try {
    const items = await List.find({}, { id: 1, title: 1 }).sort({ id: 1 });
    let results = []
    // items.forEach(element => {
    //   console.log(element)
    // });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getListByID = async (req, res) => {
  try {
    const items = await List.find({ id: req.params.id }).populate('cards');
    // let results = []
    // (Card.findById({_id: }))
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllCards = async (req, res) => {
  try {
    const items = await Card.find();
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateList = async (req, res) => {
  try {
    const updatedList = await List.findOneAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // Returns new doc & applies schema validation
    );
    if (!updatedList) return res.status(404).json({ message: 'Item not found' });
    res.status(200).json(updatedList);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

exports.updateCard = async (req, res) => {
  try {
    console.log(req.body)
    const params = req.body
    const card = await Card.findOne({ id: params.id });
    if (!card) return res.status(404).json({ message: 'Card not found' });
    card.title = req.body.title
    card.orderType = req.body.orderType
    card.description = req.body.description
    card.save()
    res.status(204).json({ message: 'Card moved successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteList = async (req, res) => {
  try {
    const deletedList = await List.findByIdAndDelete(req.params.id);
    if (!deletedList) return res.status(404).json({ message: 'Item not found' });
    res.status(200).json({ message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.deleteCard = async (req, res) => {
  try {
    const deletedCard = await Card.findByIdAndDelete(req.params.id);
    if (!deletedCard) return res.status(404).json({ message: 'Item not found' });
    res.status(200).json({ message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.moveCard = async (req, res) => {
  try {
    console.log(req.body)
    const params = req.body
    const card = await Card.findOne({ id: params.cardID });
    if (!card) return res.status(404).json({ message: 'Card not found' });
    const oldList = await List.findOneAndUpdate({ cards: card._id })
    if (oldList) {
      oldList.cards.pull(card._id)
      oldList.save()
    }
    if (params.newList) {
      const newList = await List.findOne({ id: params.newList })
      newList.cards.push(card._id)
      if (!newList) return res.status(404).json({ message: 'New List not found' });
      newList.save()
    }
    res.status(204).json({ message: 'Card moved successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

exports.getLastCardID = async (req, res) => {
  try {
    const card = await Card.aggregate([
      {
        $addFields: {
          numericPart: {
            $toInt: {
              $arrayElemAt: [{ $split: ["$id", "C"] }, 1]
            }
          }
        }
      },
      {
        $sort: { numericPart: -1 } // 1 for ascending, -1 for descending
      }
    ]).limit(1)
    console.log(card)

    res.status(200).json({ id: card[0].id });
  } catch (error) {
    res.status(200).json({ id: 'C0' });
  }
}

exports.removeCardFromList = async (req, res) => {
  try {
    console.log(req.body)
    const params = req.body
    const card = await Card.findOne({ id: params.cardID });
    if (!card) return res.status(404).json({ message: 'Card not found' });
    const oldList = await List.findOneAndUpdate({ cards: card._id })
    if (oldList) {
      oldList.cards.pull(card._id)
      oldList.save()
    }
    res.status(204).json({ message: 'Card removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

exports.bulkCreatePictures = async (req, res) => {
  try {
    console.log(req.body)
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No files were selected for upload.' });
    }
    console.log(req.files)
    // Map through files to send metadata details back
    const fileDetails = req.files.map(file => ({
      path: file.path,
      fileName: file.filename
    }));

    const pictures = await Picture.create(fileDetails)

    // res.status(200).json({
    //     message: 'All files uploaded successfully!',
    //     filesCount: req.files.length,
    //     data: fileDetails
    // });
    console.log(pictures)
    res.status(200).json(pictures);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error during upload.' });
  }
};

exports.getPictures = async (req, res) => {
  try {
    let items
    if (req.body.ids.length > 0) {
      items = await Picture.find({ _id: { $in: req.body.ids } });
    }
    let filenames = []
    items.forEach(element => {
      filenames.append(element.fileName)
    });
    res.status(200).json(filenames);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createCommentUnderCard = async (req, res) => {
  try {
    console.log(req.user.username)
    let newComment = new Comment({text: req.body.text});
    const user = await User.findOne({ username: req.user.username })
    newComment.user = user._id
    await newComment.save();
    const card = await Card.findOne({id: req.body.cardID})
    card.comments.push(newComment._id)
    await card.save();
    res.status(201).json(newComment, card.id);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


exports.getCardWithComments = async (req, res) => {
  try {
    const items = await Card.findOne({ id: req.params.id })
      .populate('comments')
      .populate({path: 'comments', populate:{path:'user', select: 'username'}});
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

