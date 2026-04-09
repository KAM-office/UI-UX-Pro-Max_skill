import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import { leaveRequests } from "@/lib/mock-data";

export default function LeaveRequestsTable() {
  return (
    <div className="rounded-card border border-card-border bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-heading text-base font-semibold text-text-primary">
            Recent Leave Requests
          </h3>
          <p className="text-sm text-text-secondary">
            Latest employee leave applications
          </p>
        </div>
        <button className="text-sm font-medium text-primary transition-colors duration-150 hover:text-primary-dark cursor-pointer">
          View All
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-card-border text-left">
              <th className="pb-3 text-xs font-medium uppercase tracking-wider text-text-secondary">
                Employee
              </th>
              <th className="pb-3 text-xs font-medium uppercase tracking-wider text-text-secondary">
                Type
              </th>
              <th className="pb-3 text-xs font-medium uppercase tracking-wider text-text-secondary">
                From
              </th>
              <th className="pb-3 text-xs font-medium uppercase tracking-wider text-text-secondary">
                To
              </th>
              <th className="pb-3 text-xs font-medium uppercase tracking-wider text-text-secondary">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {leaveRequests.map((request) => (
              <tr
                key={request.id}
                className="border-b border-card-border last:border-0"
              >
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <Avatar initials={request.initials} size="sm" />
                    <span className="text-sm font-medium text-text-primary">
                      {request.name}
                    </span>
                  </div>
                </td>
                <td className="py-3 text-sm text-text-secondary">
                  {request.type}
                </td>
                <td className="py-3 text-sm text-text-secondary">
                  {request.from}
                </td>
                <td className="py-3 text-sm text-text-secondary">
                  {request.to}
                </td>
                <td className="py-3">
                  <Badge status={request.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
