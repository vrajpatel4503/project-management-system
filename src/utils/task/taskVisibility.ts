import { Task } from "@/types/task.types";

interface GetVisibleTasksParams {
  tasks: Task[];
  currentUserId?: string;
  canViewAllTasks: boolean;
}

/**
 * Applies the "who can see this task" business rule.
 * Admins / PMs / team leads (canViewAllTasks) see everything;
 * everyone else only sees tasks assigned to them.
 */
export function getVisibleTasks({
  tasks,
  currentUserId,
  canViewAllTasks,
}: GetVisibleTasksParams): Task[] {
  if (canViewAllTasks) {
    return tasks;
  }

  return tasks.filter((task) => task.assignedTo === currentUserId);
}
