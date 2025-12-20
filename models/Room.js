const mongoose = require("mongoose");
const roomSchema = new mongoose.Schema(
  {
    roomNumber: { type: Number, required: true, unique: true },
    type: { type: String, enum: ["Single", "Double", "Suite"], required: true },
    price: { type: Number, required: true },
    status: {
      type: String,
      enum: ["Available", "Booked"],
      default: "Available",
    },
  },
  { timestamps: true }
);

const Room = mongoose.model("Room", roomSchema);
module.exports = Room;
