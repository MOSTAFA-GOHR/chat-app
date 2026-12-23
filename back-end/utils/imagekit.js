const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY, // This is the default and can be omitted
});

exports.hasImagekitConfig = () => {
  return Boolean(process.env.IMAGEKIT_PRIVATE_KEY);
};

exports.uploadChatMedia = async (file) => {
  const fileName = `chat-${Date.now()}-${file.originalname}`;
  const result = await client.files.upload({
    file: await toFile(file.buffer, fileName), //required
    fileName, //required
    folder: "chat/",
  });
  return result;
};
