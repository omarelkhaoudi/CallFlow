import bcrypt from "bcryptjs";
import { prisma } from "../config/prisma.js";
import { asyncHandler } from "../utils/http.js";
import { publicUser } from "../utils/auth.js";

export const listUsers = asyncHandler(async (_req, res) => {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    include: { leads: true, calls: true, commissions: true }
  });

  res.json(users.map((user) => ({
    ...publicUser(user),
    stats: {
      leads: user.leads.length,
      calls: user.calls.length,
      contracts: user.leads.filter((lead) => lead.status === "SIGNED").length,
      commission: user.commissions.reduce((sum, item) => sum + Number(item.amount) + Number(item.bonus), 0)
    }
  })));
});

export const createUser = asyncHandler(async (req, res) => {
  const { password = "password123", ...data } = req.body;
  const user = await prisma.user.create({ data: { ...data, password: await bcrypt.hash(password, 12) } });
  res.status(201).json(publicUser(user));
});

export const updateUser = asyncHandler(async (req, res) => {
  const user = await prisma.user.update({ where: { id: req.params.id }, data: req.body });
  res.json(publicUser(user));
});
