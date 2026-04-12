import { TaskStatus } from "@/types/task";
import { Circle, Clock, CheckCircle2 } from "lucide-react";

const statusConfig: Record<TaskStatus, { label: string; className: string; icon: typeof Circle }> = {
  new: { label: "Новая", className: "bg-status-new-bg text-status-new", icon: Circle },
  in_progress: { label: "В работе", className: "bg-status-in-progress-bg text-status-in-progress", icon: Clock },
  done: { label: "Готово", className: "bg-status-done-bg text-status-done", icon: CheckCircle2 },
};

export function StatusBadge({ status }: { status: TaskStatus }) {
  const config = statusConfig[status];
  const Icon = config.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${config.className}`}>
      <Icon className="h-3 w-3" />
      {config.label}
    </span>
  );
}
