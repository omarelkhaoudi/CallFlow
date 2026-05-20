import { prisma } from "../config/prisma.js";
import { asyncHandler } from "../utils/http.js";

export const listCommissions = asyncHandler(async (_req, res) => {
  const items = await prisma.commission.findMany({
    include: { agent: { select: { id: true, name: true, email: true } }, lead: true },
    orderBy: { createdAt: "desc" }
  });
  res.json(items);
});

export const listScripts = asyncHandler(async (_req, res) => {
  res.json(await prisma.script.findMany({ where: { active: true }, orderBy: { category: "asc" } }));
});

export const createScript = asyncHandler(async (req, res) => {
  res.status(201).json(await prisma.script.create({ data: req.body }));
});

export const listNotifications = asyncHandler(async (req, res) => {
  res.json(await prisma.notification.findMany({ where: { userId: req.user.id }, orderBy: { createdAt: "desc" } }));
});

export const markNotificationRead = asyncHandler(async (req, res) => {
  res.json(await prisma.notification.update({ where: { id: req.params.id }, data: { read: true } }));
});
