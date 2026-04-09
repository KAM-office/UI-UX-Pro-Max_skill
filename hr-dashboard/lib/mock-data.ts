import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  CalendarOff,
  Wallet,
  UserPlus,
  BarChart3,
  Building2,
  Settings,
  HelpCircle,
} from "lucide-react";

// Sidebar navigation
export const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/", active: true },
  { label: "Employees", icon: Users, href: "/employees" },
  { label: "Attendance", icon: CalendarCheck, href: "/attendance" },
  { label: "Leave", icon: CalendarOff, href: "/leave" },
  { label: "Payroll", icon: Wallet, href: "/payroll" },
  { label: "Recruitment", icon: UserPlus, href: "/recruitment" },
  { label: "Performance", icon: BarChart3, href: "/performance" },
  { label: "Department", icon: Building2, href: "/department" },
];

export const bottomNavItems = [
  { label: "Settings", icon: Settings, href: "/settings" },
  { label: "Help & Support", icon: HelpCircle, href: "/help" },
];

// KPI Cards
export const kpiData = [
  {
    label: "Total Employees",
    value: "1,248",
    trend: "+12%",
    trendUp: true,
    color: "bg-primary-100 text-primary-600",
    iconColor: "text-primary",
  },
  {
    label: "Active Now",
    value: "1,180",
    trend: "+8%",
    trendUp: true,
    color: "bg-emerald-100 text-emerald-600",
    iconColor: "text-emerald-600",
  },
  {
    label: "On Leave",
    value: "36",
    trend: "-5%",
    trendUp: false,
    color: "bg-amber-100 text-amber-600",
    iconColor: "text-amber-600",
  },
  {
    label: "New Hires",
    value: "24",
    trend: "+16%",
    trendUp: true,
    color: "bg-violet-100 text-violet-600",
    iconColor: "text-violet-600",
  },
];

// Employee Overview (Area Chart - 6 months)
export const employeeOverviewData = [
  { month: "Jul", total: 1050, active: 980 },
  { month: "Aug", total: 1080, active: 1010 },
  { month: "Sep", total: 1120, active: 1060 },
  { month: "Oct", total: 1160, active: 1090 },
  { month: "Nov", total: 1200, active: 1140 },
  { month: "Dec", total: 1248, active: 1180 },
];

// Department Distribution (Donut Chart)
export const departmentData = [
  { name: "Engineering", value: 35, color: "#6366F1" },
  { name: "Marketing", value: 20, color: "#818CF8" },
  { name: "Sales", value: 18, color: "#A5B4FC" },
  { name: "HR", value: 12, color: "#059669" },
  { name: "Design", value: 10, color: "#F59E0B" },
  { name: "Finance", value: 5, color: "#EC4899" },
];

// Attendance (Bar Chart - Weekly)
export const attendanceData = [
  { day: "Mon", present: 1120, absent: 45, late: 83 },
  { day: "Tue", present: 1150, absent: 30, late: 68 },
  { day: "Wed", present: 1100, absent: 55, late: 93 },
  { day: "Thu", present: 1140, absent: 38, late: 70 },
  { day: "Fri", present: 1080, absent: 72, late: 96 },
];

// Leave Requests
export const leaveRequests = [
  {
    id: 1,
    name: "Sarah Johnson",
    initials: "SJ",
    type: "Annual Leave",
    from: "2024-12-15",
    to: "2024-12-20",
    status: "approved" as const,
  },
  {
    id: 2,
    name: "Michael Chen",
    initials: "MC",
    type: "Sick Leave",
    from: "2024-12-18",
    to: "2024-12-19",
    status: "pending" as const,
  },
  {
    id: 3,
    name: "Emily Davis",
    initials: "ED",
    type: "Personal Leave",
    from: "2024-12-22",
    to: "2024-12-23",
    status: "approved" as const,
  },
  {
    id: 4,
    name: "James Wilson",
    initials: "JW",
    type: "Annual Leave",
    from: "2024-12-26",
    to: "2024-12-31",
    status: "rejected" as const,
  },
  {
    id: 5,
    name: "Lisa Park",
    initials: "LP",
    type: "Sick Leave",
    from: "2024-12-17",
    to: "2024-12-17",
    status: "pending" as const,
  },
  {
    id: 6,
    name: "Robert Kim",
    initials: "RK",
    type: "Annual Leave",
    from: "2024-12-20",
    to: "2024-12-24",
    status: "approved" as const,
  },
];

// Upcoming Events
export const upcomingEvents = [
  {
    id: 1,
    title: "Team Standup",
    date: "Today, 10:00 AM",
    description: "Daily engineering sync",
    color: "bg-primary",
  },
  {
    id: 2,
    title: "Q4 Review",
    date: "Dec 18, 2:00 PM",
    description: "Quarterly performance review",
    color: "bg-emerald-500",
  },
  {
    id: 3,
    title: "New Hire Onboarding",
    date: "Dec 19, 9:00 AM",
    description: "Onboarding 3 new engineers",
    color: "bg-amber-500",
  },
  {
    id: 4,
    title: "Holiday Party",
    date: "Dec 22, 6:00 PM",
    description: "Annual company celebration",
    color: "bg-pink-500",
  },
  {
    id: 5,
    title: "Year-End Payroll",
    date: "Dec 28, 12:00 PM",
    description: "Final payroll processing",
    color: "bg-violet-500",
  },
];

// Top Performers
export const topPerformers = [
  { id: 1, name: "Alice Wang", initials: "AW", department: "Engineering", score: 98 },
  { id: 2, name: "David Miller", initials: "DM", department: "Sales", score: 95 },
  { id: 3, name: "Sophia Lee", initials: "SL", department: "Marketing", score: 93 },
  { id: 4, name: "Thomas Brown", initials: "TB", department: "Design", score: 91 },
  { id: 5, name: "Nina Patel", initials: "NP", department: "HR", score: 89 },
];
