import ActivityTrendChart from "@/components/charts/ActivityTrendChart";
import AverageLatencyGauge from "@/components/charts/AverageLatencyGauge";
import LLMCostChart from "@/components/charts/LLMCostChart";
import ModelTokenUsageChart from "@/components/charts/ModelTokenUsageChart";
import Collaborations from "@/components/Collaborations";
import FilterBar from "@/components/FilterBar";
import GuardrailOverview from "@/components/GuardrailOverview";
import Panel from "@/components/Panel";
import ProductivityImpact from "@/components/ProductivityImpact";
import QuickChecks from "@/components/QuickChecks";
import StatCard from "@/components/StatCard";
import TotalSolutionsTable from "@/components/TotalSolutionsTable";
import {
  activityTrend,
  averageLatency,
  collaborations,
  guardrailOverview,
  llmCostData,
  modelUsage,
  productivityMetrics,
  quickChecks,
  solutions,
  statCards,
  userMeta,
} from "@/data/mockData";

export default function DashboardPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1600px] flex-col gap-5 px-6 py-6">
      {/* Header */}
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          <span className="font-medium text-slate-600">{userMeta.username}</span>
          {" | "}Last Updated : <span className="font-medium">{userMeta.lastUpdated}</span>
          {" | "}Created On : <span className="font-medium">{userMeta.createdOn}</span>
        </p>
      </header>

      {/* Stat cards */}
      <div className="flex flex-wrap gap-4">
        {statCards.map((card) => (
          <StatCard key={card.id} {...card} />
        ))}
      </div>

      {/* Filters */}
      <FilterBar />

      {/* Main grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left column */}
        <div className="flex flex-col gap-5 lg:col-span-4">
          <Panel title="LLM Cost Analysis">
            <LLMCostChart data={llmCostData} />
          </Panel>
          <Panel title="Quick Checks">
            <QuickChecks items={quickChecks} />
          </Panel>
          <Panel title="Guardrail Overview">
            <GuardrailOverview
              deploymentCost={guardrailOverview.deploymentCost}
              hallucination={guardrailOverview.hallucination}
            />
          </Panel>
        </div>

        {/* Middle column */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <Panel title="Total Solutions">
            <TotalSolutionsTable rows={solutions} />
          </Panel>
          <Panel title="Activity Trend">
            <ActivityTrendChart data={activityTrend} />
          </Panel>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-5 lg:col-span-3">
          <Panel title="Average Latency">
            <AverageLatencyGauge
              seconds={averageLatency.seconds}
              status={averageLatency.status}
              trend={averageLatency.trend}
            />
          </Panel>
          <Panel title="Model Wise Token Usage">
            <ModelTokenUsageChart data={modelUsage} total="1.2 B" />
          </Panel>
          <Panel title="Productivity Impact">
            <ProductivityImpact metrics={productivityMetrics} />
          </Panel>
          <Panel title="Collaborations">
            <Collaborations items={collaborations} />
          </Panel>
        </div>
      </div>
    </main>
  );
}
