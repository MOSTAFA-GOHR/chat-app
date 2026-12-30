const Message = require("../modules/messageModel");
const User = require("../modules/userModel");
const mongoose = require("mongoose");
const { uploadChatMedia, hasImagekitConfig } = require("../utils/imagekit");
const { getReceiverSocketId, io } = require("../utils/socket.io");

exports.createMessage = async (req, res, next) => {
  try {
    const text = req.body.text;
    const receiver = req.body.id;
    const loggedUser = req.user._id;

    //check if the receiver user is exist
    if (!mongoose.Types.ObjectId.isValid(receiver)) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid receiver ID",
      });
    }
    const receiverUser = await User.findById(receiver);
    if (!receiverUser) {
      return res.status(404).json({
        status: "fail",
        message: "Receiver not found",
      });
    }

    //check if the message has data or not
    const hasText = text?.trim().length > 0;
    const hasMedia =
      req.files?.images?.length > 0 || req.files?.videos?.length > 0;

    if (!hasText && !hasMedia) {
      return res.status(400).json({
        status: "fail",
        message: "You do not enter any thing",
      });
    }

    let imageUrls = [];
    let videosUrls = [];
    const images = req.files?.images || [];
    const videos = req.files?.videos || [];
    if (hasMedia) {
      if (!hasImagekitConfig()) {
        return res.status(500).json({
          status: "fail",
          message: "Media upload is not configured",
        });
      }

      const uploadedImages = await Promise.all(
        images.map((image) => uploadChatMedia(image)),
      );
      imageUrls = uploadedImages.map((file) => file.url);

      const uploadedVideos = await Promise.all(
        videos.map((file) => uploadChatMedia(file)),
      );
      videosUrls = uploadedVideos.map((file) => file.url);
    }

    const message = await Message.create({
      senderId: loggedUser,
      receiverId: receiver,
      text,
      image: imageUrls,
      video: videosUrls,
    });

    const receiverSocketId = getReceiverSocketId(receiver);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", message);
    }

    res.status(201).json({
      status: "success",
      data: { message },
    });
  } catch (err) {
    console.log("get create messages ==>", err);
    next(err);
  }
};

exports.getConversations = async (req, res, next) => {
  try {
    const loggedUser = req.user._id;

    const converstation = await Message.aggregate([
      {
        $match: { $or: [{ senderId: loggedUser }, { receiverId: loggedUser }] },
      },
      {
        $group: {
          _id: {
            $cond: [
              { $eq: ["$senderId", loggedUser] },
              "$receiverId",
              "$senderId",
            ],
          },
          lastMessageAt: { $max: "$createdAt" },
        },
      },
      {
        $sort: { lastMessageAt: -1 },
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user",
        },
      },
      {
        $unwind: "$user",
      },
    ]);

    res.status(200).json({
      status: "success",
      data: {
        converstation,
      },
    });
  } catch (err) {
    console.log("get converstaion ==>", err);
    res.status(500).json({
      status: "fail",
      message: "Somethig is wrong!",
    });
  }
};

exports.getMessages = async (req, res, next) => {
  try {
    const loggedUser = req.user._id;
    const anotherUser = req.params.id;
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 30));

    const skip = (page - 1) * limit;

    if (!mongoose.Types.ObjectId.isValid(anotherUser)) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid user ID",
      });
    }

    const messages = await Message.find({
      $or: [
        {
          senderId: loggedUser,
          receiverId: anotherUser,
        },
        {
          senderId: anotherUser,
          receiverId: loggedUser,
        },
      ],
    })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit + 1);

    const hasMor = messages.length > limit;
    if (hasMor) messages.pop();

    messages.reverse();

    res.status(200).json({
      status: "success",
      results: messages.length,
      hasMor,
      page,
      data: {
        messages,
      },
    });
  } catch (err) {
    console.log("get messages ==>", err);
    next(err);
  }
};
