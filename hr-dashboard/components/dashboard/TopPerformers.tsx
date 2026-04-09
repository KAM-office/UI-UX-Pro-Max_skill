import Avatar from "@/components/ui/Avatar";
import { topPerformers } from "@/lib/mock-data";

export default function TopPerformers() {
  return (
    <div className="rounded-card border border-card-border bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-heading text-base font-semibold text-text-primary">
            Top Performers
          </h3>
          <p className="text-sm text-text-secondary">
            Highest rated this quarter
          </p>
        </div>
        <button className="text-sm font-medium text-primary transition-colors duration-150 hover:text-primary-dark cursor-pointer">
          View All
        </button>
      </div>
      <ul className="space-y-3">
        {topPerformers.map((performer, index) => (
          <li
            key={performer.id}
            className="flex items-center gap-3 rounded-lg p-2 transition-colors duration-150 hover:bg-background"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary-50 text-xs font-bold text-primary shrink-0">
              {index + 1}
            </span>
            <Avatar initials={performer.initials} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">
                {performer.name}
              </p>
              <p className="text-xs text-text-secondary">
                {performer.department}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className="h-2 w-16 overflow-hidden rounded-full bg-primary-100">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${performer.score}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-text-primary w-7 text-right">
                {performer.score}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
