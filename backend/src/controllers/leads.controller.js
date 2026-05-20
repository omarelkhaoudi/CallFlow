import { prisma } from "../config/prisma.js";
import { asyncHandler, pagination } from "../utils/http.js";

const include = { assignedAgent: { select: { id: true, name: true, email: true, role: true } }, calls: true };

export const listLeads = asyncHandler(async (req, res) => {
  const { page, limit, skip, take } = pagination(req.query);
  const { search, status, agentId, sort = "createdAt", order = "desc" } = req.query;
  const where = {
    ...(status ? { status } : {}),
    ...(agentId ? { assignedAgentId: agentId } : {}),
    ...(search
      ? {
          OR: [
            { fullName: { contains: search, mode: "insensitive" } },
            { phone: { contains: search, mode: "insensitive" } },
            { city: { contains: search, mode: "insensitive" } }
          ]
        }
      : {})
  };

  const [items, total] = await Promise.all([
    prisma.lead.findMany({ where, include, skip, take, orderBy: { [sort]: order } }),
    prisma.lead.count({ where })
  ]);
  res.json({ items, meta: { page, limit, total, pages: Math.ceil(total / limit) } });
});

export const createLead = asyncHandler(async (req, res) => {
  const lead = await prisma.lead.create({ data: req.body, include });
  req.io.emit("lead:created", lead);
  res.status(201).json(lead);
});

export const updateLead = asyncHandler(async (req, res) => {
  const lead = await prisma.lead.update({ where: { id: req.params.id }, data: req.body, include });
  req.io.emit("lead:updated", lead);
  res.json(lead);
});

export const deleteLead = asyncHandler(async (req, res) => {
  await prisma.lead.delete({ where: { id: req.params.id } });
  req.io.emit("lead:deleted", { id: req.params.id });
  res.status(204).send();
});

export const addCall = asyncHandler(async (req, res) => {
  const call = await prisma.call.create({
    data: { ...req.body, leadId: req.params.id, agentId: req.user.id }
  });
  req.io.emit("call:created", call);
  res.status(201).json(call);
});
