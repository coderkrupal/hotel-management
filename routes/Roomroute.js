const express = require("express");
const Room = require("../models/Room");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const rooms = new Room(data);
    const savedRooms = await rooms.save();
    res.status(200).json(savedRooms);
  } catch (error) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
