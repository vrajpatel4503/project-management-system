"use client";

import { Pencil, Trash2 } from "lucide-react";

import Button from "../ui/button";
import SelectField from "../ui/SelectField";

import {
  TABLE_HEADERS,
  TASK_STATUS,
  TaskStatus,
  priorityStyle,
} from "@/constants/task.constants";

import { capitalize, formatLabel } from "@/utils/format";
import { TaskTableComponentProps } from "@/types/task.types";

export default function TaskTable({
  tasks,
  currentUser,
  onEdit,
  onDelete,
  onView,
  onStatusChange,
}: TaskTableComponentProps) {
  if (!tasks.length) {
    return (
      <div className="rounded-xl border border-border bg-card py-14 text-center">
        <p className="text-muted-foreground">No tasks found.</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
      <table className="min-w-275 w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border bg-muted/50">
            {TABLE_HEADERS.map((header) => (
              <th
                key={header}
                className="px-6 py-4 text-xs font-semibold tracking-wider text-muted-foreground"
              >
                {header}
              </th>
            ))}

            <th className="px-6 py-4" />
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => {
            const canMoveTask = currentUser?.id === task.assignedTo;

            return (
              <tr
                key={task.id}
                onClick={() => onView(task)}
                className="cursor-pointer border-b border-border transition-colors hover:bg-accent/30 last:border-b-0"
              >
                {/* Task */}
                <td className="px-6 py-4">
                  <p className="max-w-52 truncate text-sm font-semibold">
                    {task.title}
                  </p>
                </td>

                {/* Assigned By */}
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {capitalize(task.assignedByName)}
                </td>

                {/* Assigned To */}
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {task.assignedToName}
                </td>

                {/* Technical Position */}
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {task.technicalPosition
                    ? formatLabel(task.technicalPosition)
                    : "N/A"}
                </td>

                {/* Priority */}
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${priorityStyle(
                      task.priority,
                    )}`}
                  >
                    {formatLabel(task.priority)}
                  </span>
                </td>

                {/* Status */}
                <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                  <div className={`w-44 ${!canMoveTask ? "opacity-70" : ""}`}>
                    <SelectField
                      value={task.status}
                      options={TASK_STATUS}
                      disabled={!canMoveTask}
                      onChange={(value) =>
                        onStatusChange(task, value as TaskStatus)
                      }
                    />
                  </div>
                </td>

                {/* Due Date */}
                <td className="px-6 py-4 text-sm font-medium">
                  {task.dueDate}
                </td>

                {/* Actions */}
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit(task);
                      }}
                      className="hover:bg-primary/10 hover:text-primary"
                    >
                      <Pencil className="h-4 w-4" />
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
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
