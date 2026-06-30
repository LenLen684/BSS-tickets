const express = require("express");
// import { db } from "./db.js";

// Controller for models
const dbController = require('./dbController.js')

const router = express.Router();


router.get('/list', dbController.getAllLists);
router.get('/list/:id', dbController.getListByID);
router.post('/list', dbController.createList);
router.patch('/list/:id', dbController.updateList);
router.delete('/list/:id', dbController.deleteList);

router.get('/card', dbController.getAllCards);
router.post('/card', dbController.createCard);
router.patch('/card/:id', dbController.updateCard);
router.delete('/card/:id', dbController.deleteCard);

router.patch('/changeList', dbController.moveCard)
router.get('/lastCardID', dbController.getLastCardID)

module.exports = router;