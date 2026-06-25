import multer from "multer";
import fs from "fs";
import path from "path";

// create folder if not exists
const createFolder = (folder: string) => {
  if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, { recursive: true });
  }
};

// ================= BASE UPLOAD FUNCTION =================
export const upload = (folderName: string) => {
  const uploadPath = path.join("uploads", folderName);

  createFolder(uploadPath);

  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadPath);
    },

    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);

      const uniqueName = `${file.fieldname}-${Date.now()}-${Math.round(
        Math.random() * 1e9
      )}${ext}`;

      cb(null, uniqueName);
    },
  });

  return multer({
    storage,
    limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
    fileFilter: (req, file, cb) => {
      if (file.mimetype.startsWith("image/")) {
        cb(null, true);
      } else {
        cb(new Error("Only image files are allowed"));
      }
    },
  });
};

// DELETE OLD FILE FUNCTION
export const deleteFile = (folder: string, filename?: string) => {
  if (!filename) return;

  const filePath = path.join("uploads", folder, filename);

  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (err) {
    console.log("Delete failed:", err);
  }
};

// ================= BUFFER UPLOAD FUNCTION =================
export const uploadBuffer = () => {
  return multer({
    storage: multer.memoryStorage(), // NO DISK, ONLY BUFFER
    limits: {
      fileSize: 10 * 1024 * 1024, // 10MB per file (adjust as needed)
    },

    fileFilter: (req, file, cb) => {
      if (file.mimetype.startsWith("image/")) {
        cb(null, true);
      } else {
        cb(new Error("Only image files are allowed"));
      }
    },
  });
};