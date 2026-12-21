const express = require("express");

const app = express();

//Middleware
//parse the body
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "success",
  });
});

module.exports = app;
