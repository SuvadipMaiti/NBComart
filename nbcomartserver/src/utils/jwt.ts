import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

export const generateToken = (_id: string) => {
  return jwt.sign({ _id }, JWT_SECRET, {
    expiresIn: '7d',
  });
};


