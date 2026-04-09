import { Users, UserCheck, CalendarOff, UserPlus, TrendingUp, TrendingDown } from "lucide-react";

const iconMap = [Users, UserCheck, CalendarOff, UserPlus];

interface KpiCardProps {
  label: string;
  value: string;
  trend: string;
  trendUp: boolean;
  color: string;
  index: number;
}

export default function KpiCard({
  label,
  value,
  trend,
  trendUp,
  color,
  index,
}: KpiCardProps) {
  const Icon = iconMap[index] || Users;
  const TrendIcon = trendUp ? TrendingUp : TrendingDown;

  return (
    <div className="rounded-card border border-card-border bg-card p-5 transition-all duration-150 hover:border-primary-200">
      <div className="flex items-center justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${color}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div
          className={`flex items-center gap-1 text-xs font-medium ${
            trendUp ? "text-accent" : "text-destructive"
          }`}
        >
          <TrendIcon className="h-3.5 w-3.5" />
          {trend}
        </div>
      </div>
      <p className="mt-4 font-heading text-2xl font-bold text-text-primary">
        {value}
      </p>
      <p className="mt-1 text-sm text-text-secondary">{label}</p>
    </div>
  );
}
