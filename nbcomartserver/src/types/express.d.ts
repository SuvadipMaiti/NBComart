import { Role } from "./role";

declare global {
  namespace Express {
    interface Request {
      user?: {
        _id: string;
        role: Role;
      };
    }
  }
}

export {};