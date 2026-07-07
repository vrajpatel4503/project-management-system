"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import KanbanCard from "./KanbanCard";

import { Task } from "@/types/task.types";
import { TaskStatus } from "@/constants/task.constants";
import { Employee } from "@/types/employee.types";

type KanbanColumnProps = {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  currentUser: Employee | null;
};

export default function KanbanColumn({
  title,
  status,
  tasks,
  onEdit,
  onDelete,
  currentUser
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
    data: {
      type: "column",
      status,
    },
  });

  return (
    <div className="flex h-[calc(100vh-220px)] w-80 shrink-0 flex-col rounded-xl border bg-muted/30">
      {/* Header */}
      <div className="border-b bg-background px-4 py-3">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">{title}</h2>

          <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">
            {tasks.length}
          </span>
        </div>
      </div>

      {/* Drop Area */}
      <div
        ref={setNodeRef}
        className={`flex-1 overflow-y-auto p-4 transition-colors duration-300 ease-out ${
          isOver ? "bg-primary/5 ring-1 ring-inset ring-primary/20" : ""
        }`}
      >
        <SortableContext
          items={tasks.map((task) => task.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-4">
            {tasks.length === 0 ? (
              <div className="flex h-32 items-center justify-center rounded-lg border-2 border-dashed text-sm text-muted-foreground">
                Drop Task Here
              </div>
            ) : (
              tasks.map((task) => (
                <KanbanCard
                  key={task.id}
                  task={task}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  currentUser={currentUser}
                />
              ))
            )}
          </div>
        </SortableContext>
      </div>
    </div>
  );
}
