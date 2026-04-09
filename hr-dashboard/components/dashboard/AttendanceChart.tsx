"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { attendanceData } from "@/lib/mock-data";

export default function AttendanceChart() {
  return (
    <div className="rounded-card border border-card-border bg-card p-5">
      <h3 className="font-heading text-base font-semibold text-text-primary">
        Attendance Overview
      </h3>
      <p className="mb-4 text-sm text-text-secondary">
        Weekly attendance breakdown
      </p>
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={attendanceData}
            margin={{ top: 5, right: 10, left: -10, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E0E7FF" />
            <XAxis
              dataKey="day"
              tick={{ fontSize: 12, fill: "#64748B" }}
              axisLine={{ stroke: "#E0E7FF" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "#64748B" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "#fff",
                border: "1px solid #E0E7FF",
                borderRadius: "8px",
                fontSize: "13px",
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
            />
            <Bar
              dataKey="present"
              name="Present"
              fill="#6366F1"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="late"
              name="Late"
              fill="#F59E0B"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="absent"
              name="Absent"
              fill="#FCA5A5"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
