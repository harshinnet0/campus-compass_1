import express from 'express';
import { upload } from '../config/cloudinary.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, admin, upload.single('image'), (req, res) => {
  if (req.file) {
    res.json({
      message: 'Image uploaded successfully',
      imageUrl: req.file.path
    });
  } else {
    res.status(400).json({ message: 'No image uploaded' });
  }
});

export default router;
