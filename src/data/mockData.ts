import {
  ActivityPoint,
  CollaborationItem,
  HourlyCostPoint,
  ModelUsageSlice,
  QuickCheckItem,
  SolutionRow,
  StatCardData,
  TrendMetric,
} from "@/types/dashboard";

export const userMeta = {
  username: "ikegaluser",
  lastUpdated: "12/02/26",
  createdOn: "08/12/25",
};

export const statCards: StatCardData[] = [
  {
    id: "cost",
    label: "Costing Till Date",
    value: "$50",
    gradient: "from-[#3B2467] to-[#7C3AED]",
  },
  {
    id: "tokens",
    label: "Tokens Used",
    value: "0.2B",
    gradient: "from-[#312E81] to-[#4338CA]",
  },
  {
    id: "solutions",
    label: "Total Solutions",
    value: "05",
    gradient: "from-[#701A45] to-[#BE185D]",
  },
  {
    id: "datasets",
    label: "Total Datasets Created",
    value: "03",
    gradient: "from-[#9D174D] to-[#DB2777]",
  },
  {
    id: "agents",
    label: "Total Agents Created",
    value: "02",
    gradient: "from-[#1E3A8A] to-[#2563EB]",
  },
];

export const llmCostData: HourlyCostPoint[] = [
  { hour: "8:00 AM", gpt: 25, gemini: 62 },
  { hour: "9:00 AM", gpt: 20, gemini: 40 },
  { hour: "10:00 AM", gpt: 15, gemini: 35 },
  { hour: "11:00 AM", gpt: 12, gemini: 25 },
  { hour: "12:00 PM", gpt: 0, gemini: 0 },
  { hour: "1:00 PM", gpt: 10, gemini: 22 },
];

export const quickChecks: QuickCheckItem[] = [
  {
    id: "deployed",
    label: "Deployed via API",
    value: 3,
    max: 5,
    displayValue: "3/5",
    barColor: "bg-rose-800",
  },
  {
    id: "downtime",
    label: "System Down Time",
    value: 6,
    max: 100,
    displayValue: "6%",
    barColor: "bg-teal-600",
  },
  {
    id: "guardrail",
    label: "Guardrail Hits",
    value: 18,
    max: 200,
    displayValue: "18 / 200",
    barColor: "bg-purple-600",
  },
];

export const solutions: SolutionRow[] = [
  {
    sno: 1,
    solution: "Financial Agent",
    owner: "Prerna",
    sharedBy: "Prerna",
    conversations: 2450,
    users: 12,
    lastEdited: "20/2/2026, 6:00PM, Fri",
    cost: "$60",
  },
  {
    sno: 2,
    solution: "Procurement",
    owner: "Indresh",
    sharedBy: "Indresh",
    conversations: 1980,
    users: 6,
    lastEdited: "20/2/2026, 6:00PM, Fri",
    cost: "$80",
  },
  {
    sno: 3,
    solution: "Company Analysis",
    owner: "You",
    sharedBy: "-",
    conversations: 1356,
    users: 8,
    lastEdited: "20/2/2026, 6:00PM, Fri",
    cost: "$80",
  },
  {
    sno: 4,
    solution: "Procurement",
    owner: "You",
    sharedBy: "-",
    conversations: 1102,
    users: 0,
    lastEdited: "20/2/2026, 6:00PM, Fri",
    cost: "$100",
  },
  {
    sno: 5,
    solution: "Alpha Sense",
    owner: "Raunak",
    sharedBy: "Raunak",
    conversations: 866,
    users: 5,
    lastEdited: "20/2/2026, 6:00PM, Fri",
    cost: "$120",
  },
];

export const activityTrend: ActivityPoint[] = [
  { time: "8:00 AM", value: 30 },
  { time: "9:00 AM", value: 55 },
  { time: "10:00 AM", value: 70 },
  { time: "11:00 AM", value: 82 },
  { time: "12:00 PM", value: 88 },
  { time: "1:00 PM", value: 40 },
  { time: "2:00 PM", value: 20 },
  { time: "3:00 PM", value: 38 },
  { time: "4:00 PM", value: 55 },
  { time: "5:00 PM", value: 65 },
  { time: "6:00 PM", value: 58 },
  { time: "7:00 PM", value: 25 },
];

export const modelUsage: ModelUsageSlice[] = [
  { name: "GPT 3.0", value: 62, color: "#6366F1" },
  { name: "Gemini", value: 38, color: "#FACC15" },
];

export const productivityMetrics: TrendMetric[] = [
  { id: "time", label: "Time Spend", value: "84 hrs", trend: 15.2 },
  { id: "reports", label: "Reports Analysed", value: "74", trend: -7.8 },
  { id: "ppt", label: "PPT Generated", value: "12", trend: 15.2 },
];

export const collaborations: CollaborationItem[] = [
  { id: "shared-with", label: "Shared with you", count: 12 },
  { id: "shared-by", label: "Shared by you", count: 6 },
  { id: "team", label: "Team Members", count: 8 },
];

export const guardrailOverview = {
  deploymentCost: "₹1,15,000",
  hallucination: "01",
};

export const averageLatency = {
  seconds: 42.8,
  status: "Moderate",
  trend: 15.2,
};
