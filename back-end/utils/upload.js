const multer = require("multer");
const sharp = require("sharp");

const multerStorage = multer.memoryStorage();

const maxFileSize = 10 * 1024 * 1024;

const multerFilter = (req, file, cb) => {
  const isImage = file.mimetype.startsWith("image/");
  const isVideo = file.mimetype.startsWith("video/");
  if (isImage || isVideo) {
    cb(null, true);
  } else {
    cb(new Error("Only images and videos are allows to uplaod"), false);
  }
};

const upload = multer({
  storage: multerStorage,
  limits: { fileSize: maxFileSize },
  fileFilter: multerFilter,
});

exports.uploadFiles = upload.fields([
  { name: "videos", maxCount: 2 },
  { name: "images", maxCount: 8 },
]);

exports.resizing = async (req, res, next) => {
  if (!req.files.images) return next();
  try {
    await new Promise.all(
      req.files.images.map(async (file, i) => {
        if (file.mimetype.startsWith("image/")) {
          file.buffer = await sharp(file.buffer)
            .resize({
              width: 320,
              height: 120,
              fit: "inside",
              withoutEnlargement: true,
            })
            .toFormat("jpeg")
            .jpeg({ quality: 85 })
            .toBuffer();

          file.mimetype = "image/jpeg";
          file.originalname = `${Date.now()}.jpeg`;
        }
      }),
    );
    next();
  } catch (err) {
    next(err);
  }
};
