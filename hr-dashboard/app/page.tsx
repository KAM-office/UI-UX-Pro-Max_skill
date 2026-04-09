import { CalendarDays, Plus } from "lucide-react";
import KpiGrid from "@/components/dashboard/KpiGrid";
import EmployeeOverviewChart from "@/components/dashboard/EmployeeOverviewChart";
import DepartmentChart from "@/components/dashboard/DepartmentChart";
import AttendanceChart from "@/components/dashboard/AttendanceChart";
import LeaveRequestsTable from "@/components/dashboard/LeaveRequestsTable";
import UpcomingEvents from "@/components/dashboard/UpcomingEvents";
import TopPerformers from "@/components/dashboard/TopPerformers";

export default function DashboardPage() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-6">
      {/* Greeting Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-bold text-text-primary">
            Welcome back, Alex
          </h2>
          <div className="mt-1 flex items-center gap-2 text-sm text-text-secondary">
            <CalendarDays className="h-4 w-4" />
            {today}
          </div>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-primary-dark cursor-pointer">
          <Plus className="h-4 w-4" />
          Add Employee
        </button>
      </div>

      {/* KPI Cards */}
      <KpiGrid />

      {/* Charts Row: Employee Overview + Department */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <EmployeeOverviewChart />
        </div>
        <DepartmentChart />
      </div>

      {/* Attendance + Leave Requests */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <AttendanceChart />
        <LeaveRequestsTable />
      </div>

      {/* Events + Top Performers */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <UpcomingEvents />
        <TopPerformers />
      </div>
    </div>
  );
}
