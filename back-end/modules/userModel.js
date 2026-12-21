const mongoose = require("mongoose");
const validator = require("validator");
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "User must have name"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "User must have email"],
      unique: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: validator.isEmail,
        message: "Please provide a valid email",
      },
    },
    photo: {
      type: String,
      default: "default.jpg",
    },
    password: {
      type: String,
      required: [true, "Please provide a password."],
      minlength: [8, "Password must be at least 8 characters long."],
      maxlength: [15, "Password cannot exceed 15 characters."],
      select: false,
    },
    passwordConfirm: {
      type: String,
      required: [true, "Please provide a Confirm Password"],
      validate: {
        validator: function (el) {
          return this.password === el;
        },
        message: "passwordConfirm must match password.",
      },
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);
module.exports = User;
