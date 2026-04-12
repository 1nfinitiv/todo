import { ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({ onCreateTask }: { onCreateTask: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="rounded-2xl bg-secondary p-4 mb-4">
        <ClipboardList className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-sm font-medium text-foreground mb-1">Пока нет задач</h3>
      <p className="text-sm text-muted-foreground mb-4 max-w-[240px]">
        Начните с создания первой задачи
      </p>
      <Button size="sm" onClick={onCreateTask}>Создать задачу</Button>
    </div>
  );
}
