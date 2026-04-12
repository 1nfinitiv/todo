import { TaskStatus } from "@/types/task";
import { SortBy } from "@/hooks/useTasks";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowUpDown } from "lucide-react";

interface TaskFiltersProps {
  filterStatus: TaskStatus | "all";
  onFilterChange: (status: TaskStatus | "all") => void;
  sortBy: SortBy;
  onSortChange: (sort: SortBy) => void;
  taskCounts: Record<TaskStatus | "all", number>;
}

const filters: { value: TaskStatus | "all"; label: string }[] = [
  { value: "all", label: "Все" },
  { value: "new", label: "Новые" },
  { value: "in_progress", label: "В работе" },
  { value: "done", label: "Готово" },
];

export function TaskFilters({ filterStatus, onFilterChange, sortBy, onSortChange, taskCounts }: TaskFiltersProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-1 rounded-lg bg-secondary p-1">
        {filters.map(f => (
          <Button
            key={f.value}
            variant="ghost"
            size="sm"
            onClick={() => onFilterChange(f.value)}
            className={`h-8 rounded-md px-3 text-xs font-medium transition-all ${
              filterStatus === f.value
                ? "bg-card text-foreground shadow-task"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {f.label}
            <span className="ml-1.5 text-[10px] text-muted-foreground">{taskCounts[f.value]}</span>
          </Button>
        ))}
      </div>

      <Select value={sortBy} onValueChange={(v) => onSortChange(v as SortBy)}>
        <SelectTrigger className="w-[170px] h-8 text-xs">
          <ArrowUpDown className="h-3 w-3 mr-1.5" />
          <SelectValue placeholder="Сортировка" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="date">По дате</SelectItem>
          <SelectItem value="priority">По приоритету</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
