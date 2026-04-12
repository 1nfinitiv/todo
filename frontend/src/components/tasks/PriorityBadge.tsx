import { TaskPriority } from "@/types/task";
import { ArrowUp, ArrowRight, ArrowDown } from "lucide-react";

const priorityConfig: Record<TaskPriority, { label: string; className: string; icon: typeof ArrowUp }> = {
  high: { label: "Высокий", className: "bg-priority-high-bg text-priority-high", icon: ArrowUp },
  medium: { label: "Средний", className: "bg-priority-medium-bg text-priority-medium", icon: ArrowRight },
  low: { label: "Низкий", className: "bg-priority-low-bg text-priority-low", icon: ArrowDown },
};

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  const config = priorityConfig[priority];
  const Icon = config.icon;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${config.className}`}>
      <Icon className="h-3 w-3" />
      {config.label}
    </span>
  );
}
