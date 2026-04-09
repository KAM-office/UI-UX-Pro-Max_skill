"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { departmentData } from "@/lib/mock-data";

export default function DepartmentChart() {
  return (
    <div className="rounded-card border border-card-border bg-card p-5">
      <h3 className="font-heading text-base font-semibold text-text-primary">
        Department Distribution
      </h3>
      <p className="mb-4 text-sm text-text-secondary">
        Employee distribution across departments
      </p>
      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={departmentData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
              dataKey="value"
            >
              {departmentData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => [`${value}%`, "Share"]}
              contentStyle={{
                background: "#fff",
                border: "1px solid #E0E7FF",
                borderRadius: "8px",
                fontSize: "13px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      {/* Legend */}
      <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2">
        {departmentData.map((dept) => (
          <div key={dept.name} className="flex items-center gap-2 text-sm">
            <span
              className="h-2.5 w-2.5 rounded-full shrink-0"
              style={{ backgroundColor: dept.color }}
            />
            <span className="text-text-secondary">{dept.name}</span>
            <span className="ml-auto font-medium text-text-primary">
              {dept.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
