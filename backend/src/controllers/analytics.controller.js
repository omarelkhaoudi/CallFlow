import { prisma } from "../config/prisma.js";
import { asyncHandler } from "../utils/http.js";

export const dashboard = asyncHandler(async (_req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [totalLeads, leadsToday, signedContracts, callsMade, commissions, agents, recentActivities] = await Promise.all([
    prisma.lead.count(),
    prisma.lead.count({ where: { createdAt: { gte: today } } }),
    prisma.lead.count({ where: { status: "SIGNED" } }),
    prisma.call.count(),
    prisma.commission.findMany(),
    prisma.user.findMany({ where: { role: "AGENT" }, include: { leads: true, calls: true, commissions: true } }),
    prisma.activity.findMany({ take: 8, orderBy: { createdAt: "desc" } })
  ]);

  const revenue = commissions.reduce((sum, item) => sum + Number(item.amount) + Number(item.bonus), 0) * 5.5;
  const bestAgents = agents
    .map((agent) => {
      const contracts = agent.leads.filter((lead) => lead.status === "SIGNED").length;
      return {
        id: agent.id,
        name: agent.name,
        calls: agent.calls.length,
        contracts,
        conversion: agent.leads.length ? Math.round((contracts / agent.leads.length) * 100) : 0
      };
    })
    .sort((a, b) => b.contracts - a.contracts);

  res.json({
    metrics: {
      totalLeads,
      leadsToday,
      signedContracts,
      conversionRate: totalLeads ? Math.round((signedContracts / totalLeads) * 100) : 0,
      callsMade,
      revenue
    },
    bestAgents,
    dailyPerformance: [
      { day: "Mon", leads: 34, calls: 88, signed: 8 },
      { day: "Tue", leads: 42, calls: 104, signed: 11 },
      { day: "Wed", leads: 38, calls: 97, signed: 9 },
      { day: "Thu", leads: 55, calls: 128, signed: 16 },
      { day: "Fri", leads: 61, calls: 143, signed: 18 },
      { day: "Sat", leads: 29, calls: 70, signed: 7 },
      { day: "Sun", leads: 22, calls: 52, signed: 5 }
    ],
    recentActivities
  });
});
