import KpiCard from "./KpiCard";
import { kpiData } from "@/lib/mock-data";

export default function KpiGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpiData.map((kpi, index) => (
        <KpiCard key={kpi.label} {...kpi} index={index} />
      ))}
    </div>
  );
}
