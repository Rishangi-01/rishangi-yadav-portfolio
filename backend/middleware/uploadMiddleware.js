const multer = require('multer');

// Files are kept in memory and saved to MongoDB (see models/Image.js), not to disk:
// Vercel's filesystem is temporary, so disk uploads would disappear.
// 4MB limit keeps requests under Vercel's 4.5MB serverless body limit.
const MAX_IMAGE_SIZE = 4 * 1024 * 1024;

const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_IMAGE_SIZE },
  fileFilter: (_req, file, callback) => {
    if (file.mimetype.startsWith('image/')) {
      callback(null, true);
      return;
    }

    callback(new Error('Only image files are allowed'));
  },
});

module.exports = { imageUpload, MAX_IMAGE_SIZE };
