export const demoLeads = [
  { id: "1", fullName: "Nadia El Fassi", phone: "+212611111111", city: "Casablanca", status: "SIGNED", pipelineStage: "SIGNED", value: 420, assignedAgent: { name: "Yassine Amrani" }, tags: ["solar", "vip"] },
  { id: "2", fullName: "Mehdi Karim", phone: "+212622222222", city: "Rabat", status: "INTERESTED", pipelineStage: "INTERESTED", value: 260, assignedAgent: { name: "Lina Saidi" }, tags: ["warm"] },
  { id: "3", fullName: "Hajar Tazi", phone: "+212633333333", city: "Marrakech", status: "CALLBACK", pipelineStage: "CALLBACK", value: 180, assignedAgent: { name: "Yassine Amrani" }, tags: ["callback"] },
  { id: "4", fullName: "Adil Bennis", phone: "+212644444444", city: "Tangier", status: "NO_ANSWER", pipelineStage: "PROSPECT", value: 140, assignedAgent: { name: "Lina Saidi" }, tags: ["new"] }
];

export const chartData = [
  { day: "Mon", leads: 34, calls: 88, signed: 8 },
  { day: "Tue", leads: 42, calls: 104, signed: 11 },
  { day: "Wed", leads: 38, calls: 97, signed: 9 },
  { day: "Thu", leads: 55, calls: 128, signed: 16 },
  { day: "Fri", leads: 61, calls: 143, signed: 18 },
  { day: "Sat", leads: 29, calls: 70, signed: 7 },
  { day: "Sun", leads: 22, calls: 52, signed: 5 }
];

export const agents = [
  { id: "a1", name: "Yassine Amrani", email: "agent@callflow.test", role: "AGENT", calls: 128, contracts: 18, conversion: 32, commission: 1575 },
  { id: "a2", name: "Lina Saidi", email: "lina@callflow.test", role: "AGENT", calls: 111, contracts: 14, conversion: 27, commission: 1210 },
  { id: "a3", name: "Sara Idrissi", email: "manager@callflow.test", role: "MANAGER", calls: 64, contracts: 9, conversion: 25, commission: 820 }
];
