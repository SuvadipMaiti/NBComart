import { Request, Response } from 'express';
import sharp from 'sharp';
const archiver = require('archiver');

import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/apiError';

const imageCompressor = asyncHandler(async (req: Request, res: Response) => {
  const files = req.files as Express.Multer.File[] | undefined;

  if (!files?.length) {
    throw new ApiError(400, 'No images uploaded');
  }

  if (files.length > 10) {
    throw new ApiError(400, 'Maximum 10 images allowed');
  }

  const width = Number(req.body.width || 1200);
  const height = Number(req.body.height || 1200);
  const quality = Number(req.body.quality || 80);
  const targetSizeKB = Number(req.body.targetSizeKB || 0);
  const format = String(req.body.format || 'webp');

  const allowedFormats = ['webp', 'jpeg', 'png'];

  if (!allowedFormats.includes(format)) {
    throw new ApiError(400, 'Invalid format');
  }

  if (width < 1 || width > 10000) {
    throw new ApiError(400, 'Invalid width');
  }

  if (height < 1 || height > 10000) {
    throw new ApiError(400, 'Invalid height');
  }

  if (quality < 1 || quality > 100) {
    throw new ApiError(400, 'Invalid quality');
  }

  if (targetSizeKB && (targetSizeKB < 5 || targetSizeKB > 10000)) {
    throw new ApiError(400, 'Invalid target size');
  }

  // ================= SINGLE IMAGE =================
  if (files.length === 1) {
    const file = files[0];

    const image = sharp(file.buffer).resize({
      width,
      height,
      fit: 'inside',
      withoutEnlargement: true,
    });

    let outputBuffer: Buffer;

    switch (format) {
      case 'jpeg':
        outputBuffer = await image.jpeg({ quality, mozjpeg: true }).toBuffer();
        break;

      case 'png':
        outputBuffer = await image.png({ compressionLevel: 9 }).toBuffer();
        break;

      default:
        outputBuffer = await image.webp({ quality }).toBuffer();
    }

    const safeName = file.originalname
      .split('.')[0]
      .replace(/[^a-zA-Z0-9-_]/g, '_');

    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${safeName}-compressed.${format}"`,
    );

    res.setHeader('Access-Control-Expose-Headers', 'Content-Disposition');
    res.setHeader('Content-Type', `image/${format}`);

    return res.send(outputBuffer);
  }

  // ================= MULTIPLE IMAGES (ZIP) =================
  const archive = archiver('zip', {
    zlib: { level: 9 },
  });

  archive.on('error', (err: Error) => {
    throw err;
  });

  res.setHeader('Content-Type', 'application/zip');
  res.setHeader(
    'Content-Disposition',
    'attachment; filename="compressed-images.zip"',
  );
  res.setHeader('Access-Control-Expose-Headers', 'Content-Disposition');
  res.setHeader('Cache-Control', 'no-cache');

  archive.pipe(res);

  for (const file of files) {
    const image = sharp(file.buffer).resize({
      width,
      height,
      fit: 'inside',
      withoutEnlargement: true,
    });

    let outputBuffer: Buffer;

    if (targetSizeKB > 0 && format !== 'png') {
      let low = 1;
      let high = 100;
      let bestBuffer: Buffer | null = null;

      while (low <= high) {
        const mid = Math.floor((low + high) / 2);

        const test =
          format === 'jpeg'
            ? await image.clone().jpeg({ quality: mid, mozjpeg: true }).toBuffer()
            : await image.clone().webp({ quality: mid }).toBuffer();

        const sizeKB = test.length / 1024;

        if (sizeKB <= targetSizeKB) {
          bestBuffer = test;
          low = mid + 1;
        } else {
          high = mid - 1;
        }
      }

      outputBuffer =
        bestBuffer ||
        (format === 'jpeg'
          ? await image.clone().jpeg({ quality: 1, mozjpeg: true }).toBuffer()
          : await image.clone().webp({ quality: 1 }).toBuffer());
    } else {
      switch (format) {
        case 'jpeg':
          outputBuffer = await image.jpeg({ quality, mozjpeg: true }).toBuffer();
          break;

        case 'png':
          outputBuffer = await image.png({ compressionLevel: 9 }).toBuffer();
          break;

        default:
          outputBuffer = await image.webp({ quality }).toBuffer();
      }
    }

    const safeName = file.originalname
      .split('.')[0]
      .replace(/[^a-zA-Z0-9-_]/g, '_');

    archive.append(outputBuffer, {
      name: `${safeName}.${format}`,
    });
  }

  await archive.finalize();
});

export default {
  imageCompressor,
};