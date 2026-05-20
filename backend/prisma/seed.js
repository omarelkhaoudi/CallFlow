import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

dotenv.config({ path: new URL("../.env", import.meta.url) });

const prisma = new PrismaClient();

const users = [
  { name: "Omar Benali", email: "admin@callflow.test", role: "ADMIN", phone: "+212600000001" },
  { name: "Sara Idrissi", email: "manager@callflow.test", role: "MANAGER", phone: "+212600000002" },
  { name: "Yassine Amrani", email: "agent@callflow.test", role: "AGENT", phone: "+212600000003" },
  { name: "Lina Saidi", email: "lina@callflow.test", role: "AGENT", phone: "+212600000004" }
];

const leads = [
  ["Nadia El Fassi", "+212611111111", "Casablanca", "TotalEnergies", "SIGNED", "SIGNED", 420, ["solar", "vip"]],
  ["Mehdi Karim", "+212622222222", "Rabat", "Shell Energy", "INTERESTED", "INTERESTED", 260, ["warm"]],
  ["Hajar Tazi", "+212633333333", "Marrakech", "EDF", "CALLBACK", "CALLBACK", 180, ["callback"]],
  ["Adil Bennis", "+212644444444", "Tangier", "Engie", "NO_ANSWER", "PROSPECT", 140, ["new"]],
  ["Imane Alaoui", "+212655555555", "Agadir", "Octopus", "SIGNED", "SIGNED", 510, ["premium"]],
  ["Karim Ziani", "+212666666666", "Fes", "Iberdrola", "REJECTED", "REJECTED", 90, ["price-sensitive"]]
];

async function main() {
  const password = await bcrypt.hash("password123", 12);
  const createdUsers = [];

  for (const user of users) {
    createdUsers.push(await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: { ...user, password }
    }));
  }

  await prisma.script.createMany({
    data: [
      { title: "Opening Pitch", category: "Sales Script", content: "Hello, this is CallFlow Energy. We help families reduce monthly energy costs with supplier comparisons and contract support." },
      { title: "Price Objection", category: "Objection Handling", content: "I understand price matters. The goal of this call is to compare your current plan and only move forward if the savings are clear." },
      { title: "FAQ - Contract Timing", category: "FAQ", content: "Most contracts are reviewed within 24 hours. Customers receive confirmation by phone and email." }
    ],
    skipDuplicates: true
  });

  for (let index = 0; index < leads.length; index++) {
    const [fullName, phone, city, energySupplier, status, pipelineStage, value, tags] = leads[index];
    const agent = createdUsers[2 + (index % 2)];
    const lead = await prisma.lead.create({
      data: {
        fullName,
        phone,
        city,
        energySupplier,
        status,
        pipelineStage,
        value,
        tags,
        assignedAgentId: agent.id,
        notes: "Demo lead generated for the CallFlow workspace."
      }
    });

    await prisma.call.create({
      data: {
        leadId: lead.id,
        agentId: agent.id,
        outcome: status === "SIGNED" ? "SIGNED" : status === "CALLBACK" ? "CALLBACK" : "CONNECTED",
        duration: 240 + index * 30,
        notes: "Initial qualification call."
      }
    });

    if (status === "SIGNED") {
      await prisma.commission.create({
        data: {
          agentId: agent.id,
          leadId: lead.id,
          amount: 75,
          bonus: value > 500 ? 25 : 0,
          month: new Date().getMonth() + 1,
          year: new Date().getFullYear()
        }
      });
    }
  }

  for (const user of createdUsers) {
    await prisma.notification.create({
      data: {
        userId: user.id,
        title: "Welcome to CallFlow",
        message: "Your workspace is ready with demo leads, scripts, and analytics.",
        type: "success"
      }
    });
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
