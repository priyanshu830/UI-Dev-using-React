import { CollaborationItem } from "@/types/dashboard";
import { Share2, Users } from "lucide-react";

interface CollaborationsProps {
  items: CollaborationItem[];
}

export default function Collaborations({ items }: CollaborationsProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-100">
      <div className="flex items-center justify-between bg-indigo-950 px-4 py-2 text-sm font-semibold text-white">
        <span>Solution</span>
        <span>Count</span>
      </div>
      <ul>
        {items.map((item, index) => {
          const Icon = item.id === "team" ? Users : Share2;
          return (
            <li
              key={item.id}
              className={`flex items-center justify-between px-4 py-2.5 text-sm ${
                index % 2 === 1 ? "bg-slate-50" : ""
              }`}
            >
              <span className="flex items-center gap-2 text-slate-600">
                <Icon size={14} className="text-slate-400" />
                {item.label}
              </span>
              <span className="font-semibold text-slate-700">{item.count}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
