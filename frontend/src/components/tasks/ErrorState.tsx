import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="rounded-2xl bg-priority-high-bg p-4 mb-4">
        <AlertTriangle className="h-8 w-8 text-destructive" />
      </div>
      <h3 className="text-sm font-medium text-foreground mb-1">Что-то пошло не так</h3>
      <p className="text-sm text-muted-foreground mb-4">{message}</p>
      <Button variant="secondary" size="sm" onClick={onRetry}>Повторить</Button>
    </div>
  );
}
