import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User from "../modules/user.model";
import { ApiError } from "../utils/apiError";
import { Role } from "../types/role";

type JwtPayload = {
  _id: string;
  role: Role;
};

const JWT_SECRET = process.env.JWT_SECRET as string;

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return next(new ApiError(401, "No authorization header"));
    }

    const [scheme, token] = authHeader.split(" ");

    if (scheme !== "Bearer" || !token) {
      return next(new ApiError(401, "Invalid token format"));
    }

    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    const user = await User.findById(decoded._id).select("_id role");

    if (!user) {
      return next(new ApiError(401, "User not found"));
    }

    req.user = {
      _id: user._id.toString(),
      role: user.role as Role,
    };

    next();
  } catch (err: any) {
    if (err.name === "TokenExpiredError") {
      return next(new ApiError(401, "Token expired"));
    }
    return next(new ApiError(401, "Invalid token"));
  }
};