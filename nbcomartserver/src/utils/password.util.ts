import bcrypt from 'bcryptjs';
import crypto from 'crypto';

export const comparePassword = async (
  password: string,
  hashedPassword: string,
): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};

export const hashPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, 10);
};

// ================= GENERATE RANDOM TOKEN =================
export const generateRandomToken = (size: number = 20): string => {
  return crypto.randomBytes(size).toString("hex");
};

export const randomPasswordHashed = async (size: number = 20): Promise<string> => {
  const randomPassword = crypto.randomBytes(size).toString("hex");
  return await bcrypt.hash(randomPassword, 10);
};
