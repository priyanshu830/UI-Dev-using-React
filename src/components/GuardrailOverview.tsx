import { Tag, ShieldAlert } from "lucide-react";

interface GuardrailOverviewProps {
  deploymentCost: string;
  hallucination: string;
}

export default function GuardrailOverview({
  deploymentCost,
  hallucination,
}: GuardrailOverviewProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="flex flex-col items-center justify-center gap-2 rounded-lg bg-slate-50 py-6">
        <Tag size={20} className="text-indigo-500" />
        <span className="text-lg font-bold text-indigo-700">
          {deploymentCost}
        </span>
        <span className="text-xs font-medium text-slate-500">
          Deployment Cost
        </span>
      </div>
      <div className="flex flex-col items-center justify-center gap-2 rounded-lg bg-slate-50 py-6">
        <ShieldAlert size={20} className="text-amber-500" />
        <span className="text-lg font-bold text-amber-600">
          {hallucination}
        </span>
        <span className="text-xs font-medium text-slate-500">
          Hallucination
        </span>
      </div>
    </div>
  );
}
