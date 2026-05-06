import express from 'express';
import { getAlerts, createAlert, deleteAlert } from '../controllers/alertController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getAlerts)
  .post(protect, admin, createAlert);

router.route('/:id')
  .delete(protect, admin, deleteAlert);

export default router;
