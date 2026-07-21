import { StatCardData } from "@/types/dashboard";

export default function StatCard({ label, value, gradient }: StatCardData) {
  return (
    <div
      className={`flex min-w-[180px] flex-1 items-center justify-between rounded-lg bg-gradient-to-r ${gradient} px-5 py-4 text-white shadow-sm`}
    >
      <span className="text-sm font-medium text-white/90">{label}</span>
      <span className="text-xl font-bold">{value}</span>
    </div>
  );
}
