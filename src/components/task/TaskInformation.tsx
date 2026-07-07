"use client";

import { Task } from "@/types/task.types";
import { formatLabel } from "@/utils/format";
import { priorityStyle, statusStyle } from "@/constants/task.constants";

type TaskOverviewProps = {
  task: Task;
};

export default function TaskOverview({ task }: TaskOverviewProps) {
  const overview = [
    {
      label: "Status",
      value: (
        <span
          className={`rounded-full px-2 py-1 text-xs font-medium ${statusStyle(
            task.status,
          )}`}
        >
          {formatLabel(task.status)}
        </span>
      ),
    },
    {
      label: "Priority",
      value: (
        <span
          className={`rounded-full px-2 py-1 text-xs font-medium ${priorityStyle(
            task.priority,
          )}`}
        >
          {formatLabel(task.priority)}
        </span>
      ),
    },
    {
      label: "Assigned To",
      value: task.assignedToName || "N/A",
    },
    {
      label: "Assigned By",
      value: task.assignedByName || "N/A",
    },
    {
      label: "Technical Position",
      value: task.technicalPosition
        ? formatLabel(task.technicalPosition)
        : "N/A",
    },
    {
      label: "Due Date",
      value: task.dueDate || "N/A",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {overview.map(({ label, value }) => (
        <div
          key={label}
          className="rounded-lg border border-border bg-muted/30 p-4"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {label}
          </p>

          <div className="mt-2 text-sm font-medium">{value}</div>
        </div>
      ))}
    </div>
  );
}
