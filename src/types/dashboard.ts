export interface StatCardData {
  id: string;
  label: string;
  value: string;
  gradient: string;
}

export interface HourlyCostPoint {
  hour: string;
  gpt: number;
  gemini: number;
}

export interface QuickCheckItem {
  id: string;
  label: string;
  value: number;
  max: number;
  displayValue: string;
  barColor: string;
}

export interface SolutionRow {
  sno: number;
  solution: string;
  owner: string;
  sharedBy: string;
  conversations: number;
  users: number;
  lastEdited: string;
  cost: string;
}

export interface ActivityPoint {
  time: string;
  value: number;
}

export interface TrendMetric {
  id: string;
  label: string;
  value: string;
  trend: number;
}

export interface CollaborationItem {
  id: string;
  label: string;
  count: number;
}

export interface ModelUsageSlice {
  name: string;
  value: number;
  color: string;
}
