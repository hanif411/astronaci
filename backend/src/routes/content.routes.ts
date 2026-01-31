import { Router } from 'express';
import { getArticles, getVideos } from '../controllers/content.controller.js';
import { verifyToken, checkContentAccess } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/articles', verifyToken, getArticles);
router.get('/videos', verifyToken, getVideos);

export default router;