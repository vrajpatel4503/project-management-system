import { Task, TaskPriorityFilter, TaskStatusFilter } from "@/types/task.types";
import { TechnicalPositionFilter } from "@/types/employee.types";

export interface TaskFilterCriteria {
  search: string;
  status: TaskStatusFilter;
  priority: TaskPriorityFilter;
  technicalPosition: TechnicalPositionFilter;
}

/**
 * Pure, testable filtering logic — no React, no state.
 * Kept separate from useTaskFilters so it can be unit tested
 * without rendering a component.
 */
export function filterTasks(tasks: Task[], criteria: TaskFilterCriteria): Task[] {
  const { search, status, priority, technicalPosition } = criteria;
  const query = search.toLowerCase();

  return tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(query);
    const matchesStatus = status === "All" || task.status === status;
    const matchesPriority = priority === "All" || task.priority === priority;
    const matchesTechnicalPosition =
      technicalPosition === "All" || task.technicalPosition === technicalPosition;

    return matchesSearch && matchesStatus && matchesPriority && matchesTechnicalPosition;
  });
}
