import InputField from "../ui/InputField";
import SelectField from "../ui/SelectField";

import { TECHNICALPOSITION_FILTER_OPTIONS } from "@/constants/employee.constants";
import {
  TASK_PRIORITY_FILTER_OPTIONS,
  TASK_STATUS_FILTER_OPTIONS,
} from "@/constants/task.constants";
import { TaskPriorityFilter, TaskStatusFilter } from "@/types/task.types";
import { TechnicalPositionFilter } from "@/types/employee.types";

interface TaskFilterBarProps {
  search: string;
  technicalPosition: TechnicalPositionFilter;
  priority: TaskPriorityFilter;
  status: TaskStatusFilter;
  view: "table" | "kanban";
  onSearchChange: (value: string) => void;
  onTechnicalPositionChange: (value: TechnicalPositionFilter) => void;
  onPriorityChange: (value: TaskPriorityFilter) => void;
  onStatusChange: (value: TaskStatusFilter) => void;
  onViewChange: (view: "table" | "kanban") => void;
}

export default function TaskFilterBar({
  search,
  technicalPosition,
  priority,
  status,
  view,
  onSearchChange,
  onTechnicalPositionChange,
  onPriorityChange,
  onStatusChange,
  onViewChange,
}: TaskFilterBarProps) {
  return (
    <div className="mb-6 animate-fade-in rounded-xl py-2">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        {/* Left: Filters */}
        <div className="flex flex-wrap items-end gap-4">
          <div className="w-72">
            <InputField
              label="Search Task"
              value={search}
              onChange={onSearchChange}
              placeholder="Search by task title..."
            />
          </div>

          <div className="w-44">
            <SelectField
              label="Technical Position"
              value={technicalPosition}
              onChange={(value) =>
                onTechnicalPositionChange(value as TechnicalPositionFilter)
              }
              options={TECHNICALPOSITION_FILTER_OPTIONS}
            />
          </div>

          <div className="w-40">
            <SelectField
              label="Priority"
              value={priority}
              onChange={(value) => onPriorityChange(value as TaskPriorityFilter)}
              options={TASK_PRIORITY_FILTER_OPTIONS}
            />
          </div>

          <div className="w-40">
            <SelectField
              label="Status"
              value={status}
              onChange={(value) => onStatusChange(value as TaskStatusFilter)}
              options={TASK_STATUS_FILTER_OPTIONS}
            />
          </div>
        </div>

        {/* Right: View Toggle */}
        <div className="flex justify ">
          <div className="inline-flex rounded-lg border border-border bg-background p-1 gap-1">
            <button
              onClick={() => onViewChange("table")}
              className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                view === "table"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              Table
            </button>

            <button
              onClick={() => onViewChange("kanban")}
              className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                view === "kanban"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              Kanban
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
