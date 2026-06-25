import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/apiError";
import { Role } from "../types/role";

export const authorizeRoles =
  (...roles: Role[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    // ================= CHECK USER =================
    if (!req.user) {
      return next(new ApiError(401, "Not authorized"));
    }

    // ================= SAFETY CHECK =================
    if (roles.length === 0) {
      return next(new ApiError(500, "No roles specified"));
    }

    // ================= CHECK ROLE =================
    if (!roles.includes(req.user.role)) {
      return next(
        new ApiError(
          403,
          `Access denied. Required: ${roles.join(", ")} | Yours: ${
            req.user.role
          }`
        )
      );
    }

    next();
  };