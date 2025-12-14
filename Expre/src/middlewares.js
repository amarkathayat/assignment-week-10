import sharp from "sharp";

const createThumbnail = async (req, res, next) => {
  try {
    if (!req.file) {
      next();
      return;
    }

    const inputPath = req.file.path;
    const outputPath = req.file.path + "_thumb.png";

    await sharp(inputPath)
      .resize(160, 160)
      .png()
      .toFile(outputPath);

    next();
  } catch (err) {
    next(err);
  }
};

export { createThumbnail };
