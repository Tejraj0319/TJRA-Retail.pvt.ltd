const express = require("express");
const router = express.Router();
const EventController = require("../controllers/event.controller");

router.post("/", EventController.createEvent);

module.exports = router;
