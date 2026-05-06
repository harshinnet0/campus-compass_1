import { protect, admin } from './authMiddleware.js';

// Re-exporting from authMiddleware for easier importing if needed, 
// though they are combined in authMiddleware in many projects.
// As per instructions we have separate adminMiddleware.js.
export const adminMiddleware = [protect, admin];
