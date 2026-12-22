const path = require("path");

const express = require("express");
const clerk = require("@clerk/express");
const cors = require("cors");

const app = express();

//Middleware
//parse the body
app.use(express.json());
// corse middelware
app.use(
  cors({
    origin: "http://localhost:5173/",
    credentials: true, //allows user send cookies and header auth
  }),
);
//Clerk middelware auth
app.use(clerk.clerkMiddleware());
//Static folder
app.use(express.static(path.join(__dirname, "..", "Front-end", "dist")));

app.all("/{*any}", (req, res, next) => {
  res.sendFile(
    path.join(path.join(__dirname, "..", "Front-end", "dist"), "index.html"),
    (err) => next(err),
  );
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "success",
  });
});

module.exports = app;
