import type { UserModel } from "../generated/prisma/models/User.js";

type AuthUser = Pick<UserModel, "id" | "fullName" | "email">;

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

export {};
