import jwt from "jsonwebtoken";
import { prisma } from "../config/prisma.js";
import { env } from "../config/env.js";
import { ApiError } from "../utils/http.js";

export async function authenticate(req, _res, next) {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) throw new ApiError(401, "Authentication required");

    const payload = jwt.verify(header.slice(7), env.jwtSecret);
    const user = await prisma.user.findUnique({ where: { id: payload.id } });
    if (!user || !user.active) throw new ApiError(401, "Invalid session");

    req.user = user;
    next();
  } catch (error) {
    next(error.status ? error : new ApiError(401, "Invalid or expired token"));
  }
}

export function authorize(...roles) {
  return (req, _res, next) => {
    if (!roles.includes(req.user.role)) return next(new ApiError(403, "Insufficient permissions"));
    next();
  };
}
