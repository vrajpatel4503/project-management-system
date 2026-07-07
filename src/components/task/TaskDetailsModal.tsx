"use client";

import { X } from "lucide-react";

import { Task } from "@/types/task.types";
import TaskActivity from "./TaskActivity";
import TaskOverview from "./TaskInformation";

interface TaskDetailsModalProps {
  open: boolean;
  task: Task | null;
  onClose: () => void;
}

export default function TaskDetailsModal({
  open,
  task,
  onClose,
}: TaskDetailsModalProps) {
  if (!open || !task) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-[70vh] max-w-2xl flex-col overflow-hidden rounded-2xl border bg-background shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div>
            <h2 className="text-xl font-semibold">Task Details</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              View complete information about this task.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 transition-colors hover:bg-muted"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <div className="space-y-6">
            {/* Task Title */}
            <div>
              <h3 className="text-2xl font-bold tracking-tight">
                {task.title || "Untitled Task"}
              </h3>

              <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
                {task.description || "No description available."}
              </p>
            </div>

            {/* Task Information */}
            <div className="rounded-xl border bg-muted/20 p-5">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Task Information
              </h4>

              <TaskOverview task={task} />
            </div>

            {/* Activity */}
            <div className="rounded-xl border bg-muted/20 p-5">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Activity History
              </h4>

              <TaskActivity history={task.history} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
