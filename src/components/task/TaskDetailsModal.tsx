"use client";

import { Clock3, X } from "lucide-react";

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
      <div className="flex max-h-[80vh] w-[70vh] max-w-2xl flex-col overflow-hidden rounded-2xl border bg-background shadow-2xl animate-in fade-in zoom-in-95 duration-200">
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
            className="rounded-full p-2 transition-colors bg-muted"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {/* Task Information */}
          <div className="rounded-lg border bg-muted/20 p-4 mb-2">
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Task Information
            </h4>

            <TaskOverview task={task} />
          </div>

          {/* Activity */}
          <div className="rounded-lg border bg-muted/20 p-4">
            <div className="mb-5 flex items-center gap-2">
              <Clock3 size={18} />
              <h3 className="text-lg font-semibold">Activity History</h3>
            </div>

            <TaskActivity history={task.history} />
          </div>
        </div>
      </div>
    </div>
  );
}
