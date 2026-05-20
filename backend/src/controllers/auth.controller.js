import bcrypt from "bcryptjs";
import { prisma } from "../config/prisma.js";
import { ApiError, asyncHandler } from "../utils/http.js";
import { publicUser, signToken } from "../utils/auth.js";

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, role = "AGENT" } = req.body;
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) throw new ApiError(409, "Email already registered");

  const user = await prisma.user.create({
    data: { name, email, phone, role, password: await bcrypt.hash(password, 12) }
  });

  res.status(201).json({ user: publicUser(user), token: signToken(user) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new ApiError(401, "Invalid email or password");
  }
  res.json({ user: publicUser(user), token: signToken(user) });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: publicUser(req.user) });
});
