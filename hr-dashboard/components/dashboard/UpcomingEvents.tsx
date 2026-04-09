import { upcomingEvents } from "@/lib/mock-data";

export default function UpcomingEvents() {
  return (
    <div className="rounded-card border border-card-border bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-heading text-base font-semibold text-text-primary">
            Upcoming Events
          </h3>
          <p className="text-sm text-text-secondary">
            Scheduled meetings & events
          </p>
        </div>
        <button className="text-sm font-medium text-primary transition-colors duration-150 hover:text-primary-dark cursor-pointer">
          See All
        </button>
      </div>
      <ul className="space-y-4">
        {upcomingEvents.map((event) => (
          <li key={event.id} className="flex gap-3">
            <div className="flex flex-col items-center pt-1.5">
              <span className={`h-2.5 w-2.5 rounded-full ${event.color} shrink-0`} />
              {event.id < upcomingEvents.length && (
                <span className="mt-1 h-full w-px bg-card-border" />
              )}
            </div>
            <div className="pb-1">
              <p className="text-sm font-medium text-text-primary">
                {event.title}
              </p>
              <p className="text-xs text-text-secondary">{event.date}</p>
              <p className="mt-0.5 text-xs text-text-secondary">
                {event.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
