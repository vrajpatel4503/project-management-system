import { useMemo, useState } from "react";

import { Task, TaskPriorityFilter, TaskStatusFilter } from "@/types/task.types";
import { TechnicalPositionFilter } from "@/types/employee.types";
import { useDebounce } from "@/hooks/useDebounce";
import { filterTasks } from "@/utils/task/taskFilters";

export function useTaskFilters(visibleTasks: Task[]) {
  const [filters, setFilters] = useState({
    search: "",
    technicalPosition: "All" as TechnicalPositionFilter,
    priority: "All" as TaskPriorityFilter,
    status: "All" as TaskStatusFilter,
  });

  const debouncedSearch = useDebounce(filters.search, 500);

  const filteredTasks = useMemo(
    () =>
      filterTasks(visibleTasks, {
        ...filters,
        search: debouncedSearch,
      }),
    [visibleTasks, filters, debouncedSearch],
  );

  const setSearch = (value: string) =>
    setFilters((prev) => ({ ...prev, search: value }));

  const setTechnicalPosition = (value: TechnicalPositionFilter) =>
    setFilters((prev) => ({ ...prev, technicalPosition: value }));

  const setPriority = (value: TaskPriorityFilter) =>
    setFilters((prev) => ({ ...prev, priority: value }));

  const setStatus = (value: TaskStatusFilter) =>
    setFilters((prev) => ({ ...prev, status: value }));

  return {
    filters,
    filteredTasks,
    setSearch,
    setTechnicalPosition,
    setPriority,
    setStatus,
  };
}
