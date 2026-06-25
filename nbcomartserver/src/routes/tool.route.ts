import express from 'express';
import toolController from '../controllers/tool.controller';
import { uploadBuffer } from '../middleware/upload.middleware';

const router = express.Router();

router.post('/image-compressor',uploadBuffer().array('images', 100), toolController.imageCompressor);

export default router;