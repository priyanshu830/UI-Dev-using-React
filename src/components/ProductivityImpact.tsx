import { TrendMetric } from "@/types/dashboard";
import { Clock, FileText, Presentation } from "lucide-react";

interface ProductivityImpactProps {
  metrics: TrendMetric[];
}

const ICONS: Record<string, typeof Clock> = {
  time: Clock,
  reports: FileText,
  ppt: Presentation,
};

export default function ProductivityImpact({ metrics }: ProductivityImpactProps) {
  return (
    <ul className="space-y-4">
      {metrics.map((metric) => {
        const Icon = ICONS[metric.id] ?? Clock;
        const isPositive = metric.trend >= 0;
        return (
          <li key={metric.id} className="flex items-start gap-3">
            <span className="mt-0.5 rounded-lg bg-slate-100 p-2 text-slate-500">
              <Icon size={16} />
            </span>
            <div>
              <p className="text-xs font-medium text-slate-500">
                {metric.label}
              </p>
              <p className="text-lg font-bold text-slate-800">{metric.value}</p>
              <p
                className={`text-xs font-medium ${
                  isPositive ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {isPositive ? "▲" : "▼"} {Math.abs(metric.trend)}% vs last 7 days
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
