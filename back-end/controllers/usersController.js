const User = require("../modules/userModel");

exports.getAllUsers = async (req, res, next) => {
  try {
    const currentUserId = req.user._id;

    const users = await User.find({ _id: { $ne: currentUserId } }).select(
      "-clerkId",
    );

    if (!users) {
      res.status(404).json({
        status: "fail",
        message: "Not found!",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        results: users.length,
        users,
      },
    });
    next();
  } catch (err) {
    console.error("getAllUsers error=>", err);
    res.status(404).json({
      status: "fail",
      message: "Somthing is wrong!",
    });
  }
};
