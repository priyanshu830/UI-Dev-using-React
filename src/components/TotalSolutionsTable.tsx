import { SolutionRow } from "@/types/dashboard";

interface TotalSolutionsTableProps {
  rows: SolutionRow[];
}

const COLUMNS = [
  "Sno",
  "Solution",
  "Owner",
  "Shared By",
  "Conversations",
  "Users",
  "Last Edited",
  "Cost",
];

export default function TotalSolutionsTable({ rows }: TotalSolutionsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-gradient-to-r from-amber-800 to-amber-700 text-white">
            {COLUMNS.map((col) => (
              <th key={col} className="whitespace-nowrap px-3 py-2 font-semibold">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.sno}
              className="border-b border-slate-100 last:border-none even:bg-slate-50/60"
            >
              <td className="px-3 py-2 text-slate-500">{row.sno}</td>
              <td className="px-3 py-2 font-medium text-slate-700">
                {row.solution}
              </td>
              <td className="px-3 py-2 text-slate-500">{row.owner}</td>
              <td className="px-3 py-2 text-slate-500">{row.sharedBy}</td>
              <td className="px-3 py-2 text-slate-500">
                {row.conversations.toLocaleString()}
              </td>
              <td className="px-3 py-2 text-slate-500">{row.users}</td>
              <td className="px-3 py-2 text-slate-400">{row.lastEdited}</td>
              <td className="px-3 py-2 font-semibold text-slate-700">
                {row.cost}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
