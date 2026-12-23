const User = require("../modules/userModel");
const { getAuth } = require("@clerk/express");

exports.protect = async (req, res, next) => {
  try {
    const { isAuthenticated, userId } = getAuth(req);

    if (!isAuthenticated || !userId) {
      return res.status(401).json({
        status: "fail",
        message: "you are not authorized",
      });
    }

    const user = await User.findOne({ clerkId: userId });

    if (!user) {
      return res.status(404).json({
        status: "fali",
        message: "The user does no longer exist",
      });
    }

    req.user = user;
    next();
  } catch (err) {
    res.status(500).json({
      status: "fail",
      message: "Somthing is wrong!",
    });
  }
};

exports.me = async (req, res, next) => {
  const user = req.user;
  if (!user) {
    return res.status(401).json({
      status: "fail",
      message: "You are not authorized",
    });
  }

  res.status(200).json({
    status: "success",
    data: {
      user,
    },
  });
};
