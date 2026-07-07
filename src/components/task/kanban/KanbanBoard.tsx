"use client";

import { useMemo, useState } from "react";

import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
  DragOverlay,
  defaultDropAnimationSideEffects,
  DropAnimation,
  pointerWithin,
} from "@dnd-kit/core";

import KanbanColumn from "./KanbanColumn";
import KanbanCardOverlay from "./KanbanCardOverlay";

import { Task } from "@/types/task.types";
import { TASK_STATUS, TaskStatus } from "@/constants/task.constants";
import { useAuthStore } from "@/lib/store/auth.store";
import { Employee } from "@/types/employee.types";

type KanbanBoardProps = {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onStatusChange: (task: Task, status: TaskStatus) => void | Promise<void>;
  onView: (task: Task) => void;
  currentUser: Employee | null
};

// Smooth "settle" animation when the card is released
const dropAnimation: DropAnimation = {
  duration: 250,
  easing: "cubic-bezier(0.25, 1, 0.5, 1)",
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: "0.4",
      },
    },
  }),
};

export default function KanbanBoard({
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
  currentUser
  // onView,
}: KanbanBoardProps) {
  // const currentUser = useAuthStore((state) => state.currentUser);

  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );

  const groupedTasks = useMemo(() => {
    const grouped = {} as Record<TaskStatus, Task[]>;

    TASK_STATUS.forEach((status) => {
      grouped[status.value] = [];
    });

    tasks.forEach((task) => {
      if (!grouped[task.status]) {
        console.error("Invalid status found:", task.status);
        return;
      }

      grouped[task.status].push(task);
    });

    return grouped;
  }, [tasks]);

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find((t) => t.id === event.active.id);

    if (task) {
      setActiveTask(task);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    setActiveTask(null);

    if (!over) return;

    // Get the dragged task
    const task = tasks.find((t) => t.id === active.id);

    if (!task) return;

    let newStatus: TaskStatus;

    if (over.data.current?.type === "column") {
      newStatus = over.data.current.status as TaskStatus;
    } else if (over.data.current?.type === "task") {
      newStatus = over.data.current.task.status as TaskStatus;
    } else {
      newStatus = over.id as TaskStatus;
    }

    // Nothing changed
    if (task.status === newStatus) return;

    onStatusChange(task, newStatus);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={pointerWithin}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveTask(null)}
    >
      <section className="w-full">
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-5">
            {TASK_STATUS.map((column) => (
              <KanbanColumn
                key={column.value}
                title={column.label}
                status={column.value}
                tasks={groupedTasks[column.value]}
                onEdit={onEdit}
                onDelete={onDelete}
                currentUser={currentUser}
              />
            ))}
          </div>
        </div>
      </section>

      <DragOverlay dropAnimation={dropAnimation}>
        {activeTask ? <KanbanCardOverlay task={activeTask} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
