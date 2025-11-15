const { pushEvent } = require("../services/event.service");

async function createEvent(req, res) {
  try {
    const event = req.body;
    await pushEvent(event);
    res.json({ message: "Event received successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

module.exports = {
  createEvent,
};
