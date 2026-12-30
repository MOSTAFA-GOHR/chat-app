const path = require("path");
const dotenv = require("dotenv");

dotenv.config({
  path: path.join(__dirname, "config.env"),
});

const mongoose = require("mongoose");

const { server } = require("./utils/socket.io");

require("./app");

const DB = process.env.DATA_BASE_URL.replace(
  "<db_password>",
  process.env.DB_PASSWORD,
);

mongoose
  .connect(DB)
  .then(() => {
    const port = process.env.PORT || 3000;
    server.listen(port, () => {
      console.log(`server is running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err.message);
    process.exit(1);
  });
