const mongoose = require("mongoose");
require("dotenv").config();

const mongodbURL = process.env.MONGODB_URL;
mongoose.connect(mongodbURL);

const db = mongoose.connection;

db.on("connected", () => {
  console.log("MongoDb connected");
});

db.on("erro", (error) => {
  console.log("MongoDb error", error);
});

db.on("disconnect", () => {
  console.log("MongoDb is disconnect from server");
});
