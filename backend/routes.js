const {upload} = require("./img_processor")
const express = require("express");
// import { db } from "./db.js";

// Controller for models
const dbController = require('./dbController.js')
const loginHandler = require('./loginHandler.js')

const router = express.Router();

// User creation
router.post('/registerUser', loginHandler.registerUser)
router.post('/loginUser', loginHandler.loginUser)
router.post('/logout', loginHandler.logout)

// loginMiddleware
// Board Data

router.get('/list', dbController.getAllLists);
router.get('/justList', dbController.getJustLists);
router.get('/list/:id', dbController.getListByID);
router.post('/list', loginHandler.loginMiddleware, dbController.createList);
router.patch('/list/:id', dbController.updateList);
router.delete('/list/:id', dbController.deleteList);

router.get('/card', dbController.getAllCards);
router.get('/cardAndComments/:id', dbController.getCardWithComments);
router.post('/card', loginHandler.loginMiddleware, dbController.createCard);
router.patch('/card', loginHandler.loginMiddleware, dbController.updateCard);
router.delete('/card/:id', dbController.deleteCard);

router.post('/comment', loginHandler.loginMiddleware, dbController.createCommentUnderCard);


router.post('/removeCard', loginHandler.loginMiddleware, dbController.removeCardFromList);
router.patch('/changeList', dbController.moveCard)
router.get('/lastCardID', dbController.getLastCardID)

router.post('/pictures', upload.array('gallery', 10), dbController.bulkCreatePictures)
router.get('/pictures', dbController.getPictures)
// router.get('/picture/:id', dbController.getPicture)

module.exports = router;