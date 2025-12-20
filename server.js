const express = require("express");
const db = require("./db");
const roomroute = require("./routes/Roomroute");
const app = express();
const bodyParser = require("body-parser");
require("dotenv").config;

// Middleware to read JSON
app.use(express.json());
// app.use(bodyParser.json());
app.use(express.static("public"));

const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Welcoem to Hotel Management.");
});

app.use("/rooms", roomroute);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
