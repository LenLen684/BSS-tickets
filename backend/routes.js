const {upload} = require("./img_processor")
const express = require("express");
// import { db } from "./db.js";

// Controller for models
const dbController = require('./dbController.js')

const router = express.Router();


router.get('/list', dbController.getAllLists);
router.get('/justList', dbController.getJustLists);
router.get('/list/:id', dbController.getListByID);
router.post('/list', dbController.createList);
router.patch('/list/:id', dbController.updateList);
router.delete('/list/:id', dbController.deleteList);

router.get('/card', dbController.getAllCards);
router.post('/card', dbController.createCard);
router.patch('/card', dbController.updateCard);
router.delete('/card/:id', dbController.deleteCard);

router.post('/removeCard', dbController.removeCardFromList);
router.patch('/changeList', dbController.moveCard)
router.get('/lastCardID', dbController.getLastCardID)

router.post('/pictures', upload.array('gallery', 10), dbController.bulkCreatePictures)
router.get('/pictures', dbController.getPictures)
// router.get('/picture/:id', dbController.getPicture)

module.exports = router;