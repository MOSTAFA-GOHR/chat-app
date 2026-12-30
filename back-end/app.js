const path = require("path");

const express = require("express");
const { app } = require("./utils/socket.io");
const clerk = require("@clerk/express");
const cors = require("cors");
const morgan = require("morgan");

const clerkWebhooks = require("./webhooks/clerk.webhook");
const usersRouter = require("./routes/usersRoutes");
const messagesRouter = require("./routes/messagesRoutes");

//Middleware
app.use(
  cors({
    origin: ["http://localhost:5173", process.env.VITE_API_URL],
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
//using webHook from clerk and make the information in raw formate by express.raw==application/json
app.use("/api/webhooks/clerk", clerkWebhooks);
//parse the body
app.use(express.json());
//request details
app.use(morgan());

//Clerk middelware auth
app.use(clerk.clerkMiddleware());
//Static folder
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/api/v1/users", usersRouter);
app.use("/api/v1/messages", messagesRouter);

app.all("/{*any}", (req, res, next) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"), (err) =>
    next(err),
  );
});

module.exports = app;
