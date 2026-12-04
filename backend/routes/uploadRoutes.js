const express = require('express');
const mongoose = require('mongoose');
const { protect } = require('../middleware/authMiddleware');
const { imageUpload, MAX_IMAGE_SIZE } = require('../middleware/uploadMiddleware');
const Image = require('../models/Image');

const router = express.Router();

const handleImageUpload = (req, res, next) => {
  imageUpload.single('image')(req, res, (error) => {
    if (!error) return next();

    const message =
      error.code === 'LIMIT_FILE_SIZE'
        ? `Image must be smaller than ${MAX_IMAGE_SIZE / (1024 * 1024)}MB`
        : error.message || 'Image upload failed';
    return res.status(400).json({ success: false, message });
  });
};

router.post('/project-image', protect, handleImageUpload, async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please select an image file' });
    }

    const image = await Image.create({
      filename: req.file.originalname,
      contentType: req.file.mimetype,
      size: req.file.size,
      data: req.file.buffer,
    });

    // PUBLIC_API_URL lets a local backend (same database) save the live URL,
    // so images uploaded from the local admin still work on the live site.
    const baseUrl = (process.env.PUBLIC_API_URL || `${req.protocol}://${req.get('host')}`).replace(/\/+$/, '');
    const imageUrl = `${baseUrl}/api/uploads/${image._id}`;
    res.status(201).json({ success: true, message: 'Image uploaded', data: { imageUrl } });
  } catch (error) {
    next(error);
  }
});

// Public: serves a stored image by id.
router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ success: false, message: 'Image not found' });
    }

    const image = await Image.findById(req.params.id).select('data contentType');
    if (!image) {
      return res.status(404).json({ success: false, message: 'Image not found' });
    }

    res.set('Content-Type', image.contentType);
    res.set('Cache-Control', 'public, max-age=31536000, immutable');
    // Allow the portfolio and admin (other origins) to display the image.
    res.set('Cross-Origin-Resource-Policy', 'cross-origin');
    res.send(image.data);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
