"use client";

import { Filter } from "lucide-react";
import { useState } from "react";

interface DropdownProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

function Dropdown({ label, options, value, onChange }: DropdownProps) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="font-semibold text-slate-700">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function FilterBar() {
  const [timeline, setTimeline] = useState("Daily");
  const [llm, setLlm] = useState("All");
  const [sortBy, setSortBy] = useState("Cost");

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
      <div className="flex items-center gap-2">
        <Filter size={16} className="text-slate-500" />
        <div>
          <p className="text-sm font-semibold text-slate-700">Filters :</p>
          <p className="text-xs text-slate-400">
            Selecting these would change values throughout the dashboard
            wherever applicable
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <Dropdown
          label="Timeline :"
          options={["Daily", "Weekly", "Monthly"]}
          value={timeline}
          onChange={setTimeline}
        />
        <Dropdown
          label="LLM"
          options={["All", "GPT 3.0", "Gemini"]}
          value={llm}
          onChange={setLlm}
        />
        <Dropdown
          label="Sort by"
          options={["Cost", "Users", "Conversations"]}
          value={sortBy}
          onChange={setSortBy}
        />
      </div>
    </div>
  );
}
