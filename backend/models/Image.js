const mongoose = require('mongoose');

// Uploaded images are stored in MongoDB so they survive Vercel's temporary filesystem.
const imageSchema = new mongoose.Schema(
  {
    filename: { type: String, required: true },
    contentType: { type: String, required: true },
    size: { type: Number, required: true },
    data: { type: Buffer, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Image', imageSchema);
