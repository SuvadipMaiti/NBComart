import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
const archiver = require('archiver');

//# ================= DOWNLOAD DB BACKUP =================
export const getDB = asyncHandler(async (req: Request, res: Response) => {
  if (!mongoose.connection.db) {
    throw new Error('Database not connected');
  }

  const now = new Date();

  const backupName = `backup-${now.getFullYear()}-${String(
    now.getMonth() + 1,
  ).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}_${String(
    now.getHours(),
  ).padStart(2, '0')}-${String(now.getMinutes()).padStart(
    2,
    '0',
  )}-${String(now.getSeconds()).padStart(2, '0')}`;

  const tempDir = path.join(process.cwd(), 'temp');
  const backupDir = path.join(tempDir, backupName);
  const zipPath = path.join(tempDir, `${backupName}.zip`);

  fs.mkdirSync(backupDir, { recursive: true });

  const collections = await mongoose.connection.db.collections();

  for (const collection of collections) {
    const data = await collection.find({}).toArray();

    fs.writeFileSync(
      path.join(backupDir, `${collection.collectionName}.json`),
      JSON.stringify(data, null, 2),
      'utf8',
    );
  }

  await new Promise<void>((resolve, reject) => {
    const output = fs.createWriteStream(zipPath);

    const archive = archiver('zip', {
      zlib: { level: 9 },
    });

    output.on('close', () => resolve());

    archive.on('error', (err: any) => reject(err));

    archive.pipe(output);

    archive.directory(backupDir, false);

    archive.finalize();
  });

  res.download(zipPath, `${backupName}.zip`, (err) => {
    try {
      fs.rmSync(backupDir, {
        recursive: true,
        force: true,
      });

      if (fs.existsSync(zipPath)) {
        fs.unlinkSync(zipPath);
      }
    } catch (cleanupError) {
      console.error('Cleanup error:', cleanupError);
    }

    if (err) {
      console.error('Download error:', err);
    }
  });
});

export default {
  getDB,
};