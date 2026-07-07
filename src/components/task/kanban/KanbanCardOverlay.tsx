"use client";

import { CalendarDays, User } from "lucide-react";

import { Task } from "@/types/task.types";
import { TASK_PRIORITY, priorityStyle } from "@/constants/task.constants";
import { capitalize } from "@/utils/format";

type KanbanCardOverlayProps = {
  task: Task;
};

// Purely visual clone shown while dragging — no interactivity, no sortable hooks.
export default function KanbanCardOverlay({ task }: KanbanCardOverlayProps) {
  return (
    <div className="w-80 scale-105 rounded-xl border bg-card p-4 shadow-xl">
      <div className="mb-3 flex flex-wrap gap-2">
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium ${priorityStyle(
            task.priority,
          )}`}
        >
          {
            TASK_PRIORITY.find((priority) => priority.value === task.priority)
              ?.label
          }
        </span>

        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
          {capitalize(task.technicalPosition ?? "".replaceAll("_", " "))}
        </span>
      </div>

      <h3 className="line-clamp-2 text-base font-semibold leading-6">
        {task.title}
      </h3>

      <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
        <User size={16} />
        <span>{task.assignedToName}</span>
      </div>

      <div className="my-4 border-t" />

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <CalendarDays size={16} />
        <span>
          <span className="font-medium">Due:</span> {task.dueDate}
        </span>
      </div>
    </div>
  );
}