import { useState, useMemo } from "react";
import { Task, TaskStatus, TaskPriority } from "@/types/task";
import { useTasks } from "@/hooks/useTasks";
import { TaskItem } from "@/components/tasks/TaskItem";
import { TaskFilters } from "@/components/tasks/TaskFilters";
import { TaskModal } from "@/components/tasks/TaskModal";
import { EmptyState } from "@/components/tasks/EmptyState";
import { LoadingSkeleton } from "@/components/tasks/LoadingSkeleton";
import { ErrorState } from "@/components/tasks/ErrorState";
import { Button } from "@/components/ui/button";
import { Plus, CheckSquare } from "lucide-react";

const Index = () => {
  const { tasks, allTasks, filterStatus, setFilterStatus, sortBy, setSortBy, addTask, updateTask, deleteTask, updateStatus, reloadTasks, isLoading, error } = useTasks();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const taskCounts = useMemo(() => ({
    all: allTasks.length,
    new: allTasks.filter(t => t.status === "new").length,
    in_progress: allTasks.filter(t => t.status === "in_progress").length,
    done: allTasks.filter(t => t.status === "done").length,
  }), [allTasks]);

  const handleSave = async (title: string, status: TaskStatus, priority: TaskPriority) => {
    if (editingTask) {
      await updateTask(editingTask.id, { title, status, priority });
    } else {
      await addTask(title, status, priority);
    }
    setEditingTask(null);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const openCreate = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-4 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <CheckSquare className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-foreground tracking-tight">Задачи</h1>
              <p className="text-xs text-muted-foreground">Всего задач: {allTasks.length}</p>
            </div>
          </div>
          <Button size="sm" onClick={openCreate} className="gap-1.5">
            <Plus className="h-4 w-4" />
            Создать задачу
          </Button>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <TaskFilters
            filterStatus={filterStatus}
            onFilterChange={setFilterStatus}
            sortBy={sortBy}
            onSortChange={setSortBy}
            taskCounts={taskCounts}
          />
        </div>

        {/* Content */}
        {isLoading ? (
          <LoadingSkeleton />
        ) : error ? (
          <ErrorState message={error} onRetry={reloadTasks} />
        ) : tasks.length === 0 ? (
          <EmptyState onCreateTask={openCreate} />
        ) : (
          <div className="space-y-2">
            {tasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onStatusChange={updateStatus}
                onEdit={handleEdit}
                onDelete={deleteTask}
              />
            ))}
          </div>
        )}
      </div>

      <TaskModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditingTask(null); }}
        onSave={handleSave}
        task={editingTask}
      />
    </div>
  );
};

export default Index;
