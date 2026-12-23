const express = require("express");
const User = require("../modules/userModel");
const { verifyWebhook } = require("@clerk/express/webhooks");

const router = express.Router();

router.post(
  "/",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    try {
      const evt = await verifyWebhook(req);
      const { id, first_name, last_name, image_url } = evt.data;
      const primaryEmail = evt.data.email_addresses?.find(
        (email) => email.id === evt.data.primary_email_address_id,
      );

      const email = primaryEmail?.email_address;

      switch (evt.type) {
        case "user.created":
        case "user.updated": {
          if (!email) {
            console.log("user has no primary email", id);
            return res.status(200).json({
              status: "success",
              message: "user skipped no primary email",
            });
          }

          const name =
            [first_name, last_name].filter(Boolean).join(" ") ||
            email.split("@")[0];
          await User.findOneAndUpdate(
            { clerkId: id },
            {
              clerkId: id,
              name,
              email,
              photo: image_url,
            },
            {
              upsert: true,
              new: true,
              runValidators: true,
              setDefaultsOnInsert: true,
            },
          );
          break;
        }
        case "user.deleted": {
          await User.findOneAndDelete({ clerkId: id });
          break;
        }
        default: {
          console.log("Unhandled webhook event:", evt.type);
        }
      }

      return res.status(200).json({
        status: "success",
        message: "Webhook processed",
      });
    } catch (err) {
      console.error("Webhook processing failed:", err);

      return res.status(400).json({
        status: "fail",
        message: "Webhook verification failed",
      });
    }
  },
);

module.exports = router;
