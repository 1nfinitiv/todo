import { useState, useCallback, useMemo, useEffect } from "react";
import { Task, TaskStatus, TaskPriority } from "@/types/task";

export type SortBy = "priority" | "date";
type ApiTask = Omit<Task, "createdAt"> & { createdAt: string };

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

function getErrorMessage(error: unknown, fallback: string) {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
    ...init,
  });

  if (!response.ok) {
    let errorMessage = "Request failed";
    try {
      const errorBody = (await response.json()) as { error?: string };
      errorMessage = errorBody.error || errorMessage;
    } catch {
      // Ignore JSON parsing errors for non-JSON responses
    }

    throw new Error(errorMessage);
  }

  return (await response.json()) as T;
}

function mapApiTask(task: ApiTask): Task {
  return {
    ...task,
    createdAt: new Date(task.createdAt),
  };
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filterStatus, setFilterStatus] = useState<TaskStatus | "all">("all");
  const [sortBy, setSortBy] = useState<SortBy>("date");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reloadTasks = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await request<ApiTask[]>(`/tasks?sort=${sortBy}`);
      setTasks(data.map(mapApiTask));
    } catch (err) {
      setError(getErrorMessage(err, "Не удалось загрузить задачи"));
    } finally {
      setIsLoading(false);
    }
  }, [sortBy]);

  useEffect(() => {
    void reloadTasks();
  }, [reloadTasks]);

  const addTask = useCallback(
    async (title: string, status: TaskStatus, priority: TaskPriority) => {
      try {
        await request<ApiTask>("/tasks", {
          method: "POST",
          body: JSON.stringify({ title, status, priority }),
        });
        await reloadTasks();
      } catch (err) {
        const errorMessage = getErrorMessage(err, "Не удалось создать задачу");
        setError(errorMessage);
        throw new Error(errorMessage);
      }
    },
    [reloadTasks]
  );

  const updateTask = useCallback(
    async (id: string, updates: Partial<Omit<Task, "id" | "createdAt">>) => {
      try {
        await request<ApiTask>(`/tasks/${id}`, {
          method: "PATCH",
          body: JSON.stringify(updates),
        });
        await reloadTasks();
      } catch (err) {
        const errorMessage = getErrorMessage(err, "Не удалось обновить задачу");
        setError(errorMessage);
        throw new Error(errorMessage);
      }
    },
    [reloadTasks]
  );

  const deleteTask = useCallback(
    async (id: string) => {
      try {
        await request<ApiTask>(`/tasks/${id}`, {
          method: "DELETE",
        });
        await reloadTasks();
      } catch (err) {
        setError(getErrorMessage(err, "Не удалось удалить задачу"));
      }
    },
    [reloadTasks]
  );

  const updateStatus = useCallback(
    async (id: string, status: TaskStatus) => {
      try {
        await updateTask(id, { status });
      } catch {
        // Error state is already handled in updateTask
      }
    },
    [updateTask]
  );

  const filteredTasks = useMemo(() => {
    return filterStatus === "all" ? tasks : tasks.filter((task) => task.status === filterStatus);
  }, [tasks, filterStatus]);

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    filterStatus,
    setFilterStatus,
    sortBy,
    setSortBy,
    addTask,
    updateTask,
    deleteTask,
    updateStatus,
    reloadTasks,
    isLoading,
    error,
    setError,
  };
}
