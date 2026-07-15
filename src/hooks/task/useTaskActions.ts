import { useState } from "react";
import { toast } from "sonner";

import { Task } from "@/types/task.types";
import { TaskStatus } from "@/constants/task.constants";
import { ALLOWED_STATUS_TRANSITIONS } from "@/constants/taskWorkflow";
import { formatLabel } from "@/utils/format";
import {
  deleteTask,
  updateTaskStatus,
} from "@/lib/firebase/tasks/task.services";
import { updateProjectTaskCounts } from "@/lib/firebase/projects/project.services";

interface CurrentUserLike {
  id: string;
  name: string;
}

interface UseTaskActionsParams {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  currentUser: CurrentUserLike | null;
}

/**
 * Owns everything that mutates a task: status transitions (with
 * optimistic update + rollback) and delete confirmation. Kept separate
 * from useTaskData so the subscription hook stays a pure data source.
 */
export function useTaskActions({
  tasks,
  setTasks,
  currentUser,
}: UseTaskActionsParams) {
  const [isDeleting, setIsDeleting] = useState(false);

  const changeTaskStatus = async (task: Task, newStatus: TaskStatus) => {
    if (!currentUser || task.status === newStatus) return;

    const allowedTransitions = ALLOWED_STATUS_TRANSITIONS[task.status];

    if (!allowedTransitions.includes(newStatus)) {
      toast.error(
        `Cannot move task from ${formatLabel(task.status)} to ${formatLabel(newStatus)}`,
      );
      return;
    }

    const previousTasks = tasks;

    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, status: newStatus } : t)),
    );

    try {
      await updateTaskStatus(task.id, task.status, newStatus, {
        id: currentUser.id,
        name: currentUser.name,
      });

      await updateProjectTaskCounts(task.projectId);

      toast.success("Task status updated");
    } catch (error) {
      console.error(error);
      setTasks(previousTasks);
      toast.error("Failed to update task");
    }
  };

  const confirmDeleteTask = async (
    task: Task | null,
    onSuccess: () => void,
  ) => {
    if (!task) return;

    try {
      setIsDeleting(true);
      await deleteTask(task.id);

      await updateProjectTaskCounts(task.projectId);

      toast.success("Task deleted successfully");
      onSuccess();
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete task");
    } finally {
      setIsDeleting(false);
    }
  };

  return { isDeleting, changeTaskStatus, confirmDeleteTask };
}
