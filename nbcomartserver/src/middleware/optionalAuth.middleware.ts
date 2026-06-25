import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User from "../modules/user.model";
import { Role } from "../types/role";

type JwtPayload = {
  _id: string;
  role: Role;
};

const JWT_SECRET = process.env.JWT_SECRET as string;

export const optionalAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    // ================= NO TOKEN → GUEST USER =================
    if (!authHeader) {
      req.user = undefined;
      return next();
    }

    const [scheme, token] = authHeader.split(" ");

    if (scheme !== "Bearer" || !token) {
      req.user = undefined;
      return next(); // DO NOT BLOCK
    }

    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    const user = await User.findById(decoded._id).select("_id role");

    if (!user) {
      req.user = undefined;
      return next(); // DO NOT BLOCK
    }

    req.user = {
      _id: user._id.toString(),
      role: user.role as Role,
    };

    return next();
  } catch (err: any) {
    // ================= ANY ERROR → GUEST MODE =================
    req.user = undefined;
    return next();
  }
};