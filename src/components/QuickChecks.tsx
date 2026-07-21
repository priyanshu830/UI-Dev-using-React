import { QuickCheckItem } from "@/types/dashboard";

interface QuickChecksProps {
  items: QuickCheckItem[];
}

export default function QuickChecks({ items }: QuickChecksProps) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.id}>
          <div className="mb-1.5 flex items-center justify-between text-sm">
            <span className="font-medium text-slate-600">{item.label}</span>
            <span className="text-slate-400">{item.displayValue}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full ${item.barColor}`}
              style={{
                width: `${Math.min(100, (item.value / item.max) * 100)}%`,
              }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
