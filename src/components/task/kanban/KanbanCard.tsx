"use client";

import { CalendarDays, Lock, Pencil, Trash2, User } from "lucide-react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import Button from "@/components/ui/button";

import { Employee } from "@/types/employee.types";
import { Task } from "@/types/task.types";

import { TASK_PRIORITY, priorityStyle } from "@/constants/task.constants";
import { capitalize } from "@/utils/format";

type KanbanCardProps = {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  currentUser: Employee | null;
};

export default function KanbanCard({
  task,
  onEdit,
  onDelete,
  currentUser,
}: KanbanCardProps) {
  // Only the assigned employee can move the task
  const canMoveTask = currentUser?.id === task.assignedTo;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    disabled: !canMoveTask,
    data: {
      type: "task",
      task,
    },
    transition: {
      duration: 200,
      easing: "cubic-bezier(0.25, 1, 0.5, 1)",
    },
  });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    visibility: isDragging ? "hidden" : "visible",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...(canMoveTask ? listeners : {})}
      className={`rounded-xl border bg-card p-3 shadow-sm transition-all duration-200
        ${
          canMoveTask
            ? "cursor-grab active:cursor-grabbing hover:shadow-md"
            : "cursor-not-allowed opacity-30"
        }`}
    >
      {/* Top */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          <span
            className={`rounded-full px-2 py-1 text-xs font-medium ${priorityStyle(
              task.priority,
            )}`}
          >
            {
              TASK_PRIORITY.find((priority) => priority.value === task.priority)
                ?.label
            }
          </span>

          <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
            {capitalize(task.technicalPosition ?? "".replaceAll("_", " "))}
          </span>
        </div>
      </div>

      {/* Task Title */}
      <h3 className="line-clamp-2 text-base font-semibold leading-6">
        {task.title}
      </h3>

      {/* Assignee */}
      <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
        <User size={16} />
        <span>{task.assignedToName}</span>
      </div>

      <div className="my-3 border-t" />

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays size={16} />

          <span>
            <span className="font-medium">Due:</span> {task.dueDate}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(task);
            }}
            className="hover:bg-primary/10 hover:text-primary"
          >
            <Pencil size={16} />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(task);
            }}
            className="hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
