import express from 'express';
import sitemapController from '../controllers/sitemap.controller';

const router = express.Router();

//# ================= PUBLIC ROUTES =================
router.get('/product', sitemapController.getProducts);
router.get('/shop', sitemapController.getShops);
router.get('/joke', sitemapController.getJokes);
router.get('/job', sitemapController.getJobs);

export default router;
