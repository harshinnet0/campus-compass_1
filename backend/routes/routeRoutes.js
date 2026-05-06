import express from 'express';
import { getRoutes, createRoute } from '../controllers/routeController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getRoutes)
  .post(protect, admin, createRoute);

export default router;
