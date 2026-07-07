"use client";

import { Plus, Upload } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import InputField from "../ui/InputField";
import SelectField from "../ui/SelectField";

import { useDebounce } from "@/hooks/useDebounce";
import { useAuthStore } from "@/lib/store/auth.store";

import { TECHNICALPOSITION_FILTER_OPTIONS } from "@/constants/employee.constants";

import {
  Task,
  TaskDetailsProps,
  TaskPriorityFilter,
  TaskStatusFilter,
} from "@/types/task.types";

import { TechnicalPositionFilter } from "@/types/employee.types";
import {
  TASK_PRIORITY_FILTER_OPTIONS,
  TASK_STATUS_FILTER_OPTIONS,
  TaskStatus,
} from "@/constants/task.constants";
import TaskCard from "./TaskTable";
import AddNewTaskModal from "./AddNewTaskModal";
import {
  deleteTask,
  subscribeTasksByProject,
  updateTaskStatus,
} from "@/lib/firebase/tasks/task.services";
import KanbanBoard from "./kanban/KanbanBoard";
import EditTaskModal from "./EditTaskModal";
import DeleteConfirmationModal from "../ui/DeleteConfimationModal";
import { toast } from "sonner";
import TaskDetailsModal from "./TaskDetailsModal";
import TaskTable from "./TaskTable";
import { ALLOWED_STATUS_TRANSITIONS } from "@/constants/taskWorkflow";
import { formatLabel } from "@/utils/format";

export default function TaskDetails({ project }: TaskDetailsProps) {
  // ---------- Zustand ----------
  const currentUser = useAuthStore((state) => state.currentUser);
  const loading = useAuthStore((state) => state.loading);

  const isAdmin = currentUser?.role === "admin";
  const isTeamLead = currentUser?.employeeType === "team_leader";
  const isManager = currentUser?.employeeType === "project_manager";

  // ---------- State ----------
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const [filters, setFilters] = useState({
    search: "",
    technicalPosition: "All" as TechnicalPositionFilter,
    priority: "All" as TaskPriorityFilter,
    status: "All" as TaskStatusFilter,
  });

  const [modal, setModal] = useState<
    "add" | "edit" | "delete" | "details" | null
  >(null);

  const [view, setView] = useState<"table" | "kanban">("table");

  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeTasksByProject(project.id, setTasks);

    return unsubscribe;
  }, [project.id]);

  // ---------- Filter ----------

  const { search, technicalPosition, priority, status } = filters;

  const debouncedSearchQuery = useDebounce(search, 500);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(debouncedSearchQuery.toLowerCase());

      const matchesTechnicalPosition =
        technicalPosition === "All" ||
        task.technicalPosition === technicalPosition;

      const matchesPriority = priority === "All" || task.priority === priority;

      const matchesStatus = status === "All" || task.status === status;

      return (
        matchesSearch &&
        matchesTechnicalPosition &&
        matchesPriority &&
        matchesStatus
      );
    });
  }, [tasks, debouncedSearchQuery, technicalPosition, priority, status]);

  // ----- handle Edit Task ------
  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setModal("edit");
  };

  // ----- handle Delete Task ------
  const handleDelete = (task: Task) => {
    setSelectedTask(task);
    setModal("delete");
  };

  // ------ handle view Task ------
  const handleDetailsTask = (task: Task) => {
    setSelectedTask(task);
    setModal("details");
  };

  // -- handle confirm delete -----
  const handleConfirmDelete = async () => {
    if (!selectedTask) return;

    try {
      setIsDeleting(true);

      await deleteTask(selectedTask.id);

      toast.success("Task deleted successfully");

      setModal(null);
      setSelectedTask(null);
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete task");
    } finally {
      setIsDeleting(false);
    }
  };

  // handle task status Change
  const handleTaskStatusChange = async (task: Task, newStatus: TaskStatus) => {
    if (!currentUser) return;

    if (task.status === newStatus) return;

    const allowedTransitions = ALLOWED_STATUS_TRANSITIONS[task.status];

    if (!allowedTransitions.includes(newStatus)) {
      toast.error(
        `Cannot move task from ${formatLabel(task.status)} to ${formatLabel(
          newStatus,
        )}`,
      );

      return;
    }

    const previousTasks = tasks;

    // Optimistic UI update
    setTasks((prev) =>
      prev.map((t) =>
        t.id === task.id
          ? {
              ...t,
              status: newStatus,
            }
          : t,
      ),
    );

    try {
      await updateTaskStatus(task.id, task.status, newStatus, {
        id: currentUser.id,
        name: currentUser.name,
      });

      toast.success("Task status updated");
    } catch (error) {
      console.error(error);

      setTasks(previousTasks);

      toast.error("Failed to update task");
    }
  };

  if (loading) return null;

  return (
    <>
      {/* ==================================================
          Page Header
      ================================================== */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Tasks
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            {filteredTasks.length} tasks in this project
          </p>
        </div>

        {(isAdmin || isTeamLead || isManager) && (
          <div className="flex items-center gap-4">
            {/* Import Excel */}
            <button
              // onClick={() => setOpen(true)}
              className="flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all hover:bg-emerald-700 hover:shadow-md"
            >
              <Upload size={16} />
              Import Excel
            </button>

            {/* Add Task */}
            <button
              onClick={() => setModal("add")}
              className="flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:opacity-90 hover:shadow-md"
            >
              <Plus size={16} />
              New Task
            </button>
          </div>
        )}
      </div>

      <div className="mb-6 flex items-center justify-end">
        <div className="inline-flex rounded-lg border bg-background p-1 gap-1">
          <button
            onClick={() => setView("table")}
            className={`rounded-md px-4 py-2 text-sm font-medium transition ${
              view === "table"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            Table
          </button>

          <button
            onClick={() => setView("kanban")}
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

      {/* ==================================================
          Task Filters
      ================================================== */}
      <div className="mb-6 animate-fade-in rounded-xl py-2">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <InputField
            label="Search Task"
            value={search}
            onChange={(value) =>
              setFilters((prev) => ({
                ...prev,
                search: value,
              }))
            }
            placeholder="Search by task title..."
          />

          <SelectField
            label="Technical Position"
            value={technicalPosition}
            onChange={(value) =>
              setFilters((prev) => ({
                ...prev,
                technicalPosition: value as TechnicalPositionFilter,
              }))
            }
            options={TECHNICALPOSITION_FILTER_OPTIONS}
          />

          <SelectField
            label="Priority"
            value={priority}
            onChange={(value) =>
              setFilters((prev) => ({
                ...prev,
                priority: value as TaskPriorityFilter,
              }))
            }
            options={TASK_PRIORITY_FILTER_OPTIONS}
          />

          <SelectField
            label="Status"
            value={status}
            onChange={(value) =>
              setFilters((prev) => ({
                ...prev,
                status: value as TaskStatusFilter,
              }))
            }
            options={TASK_STATUS_FILTER_OPTIONS}
          />
        </div>
      </div>

      {/* ==================================================
          Task Table
      ================================================== */}
      <div className="animate-fade-in">
        {view === "table" ? (
          <TaskTable
            tasks={filteredTasks}
            onEdit={handleEditTask}
            onDelete={handleDelete}
            onView={handleDetailsTask}
            onStatusChange={handleTaskStatusChange}
            currentUser={currentUser}
          />
        ) : (
          <KanbanBoard
            tasks={filteredTasks}
            onEdit={handleEditTask}
            onDelete={handleDelete}
            onStatusChange={handleTaskStatusChange}
            onView={handleDetailsTask}
            currentUser={currentUser}
          />
        )}
      </div>

      <AddNewTaskModal
        open={modal === "add"}
        onClose={() => setModal(null)}
        project={project}
      />

      <EditTaskModal
        open={modal === "edit"}
        task={selectedTask}
        project={project}
        onClose={() => {
          setModal(null);
          setSelectedTask(null);
        }}
      />

      <TaskDetailsModal
        open={modal === "details"}
        task={selectedTask}
        onClose={() => {
          setModal(null);
          setSelectedTask(null);
        }}
      />

      <DeleteConfirmationModal
        isOpen={modal === "delete"}
        title={`Delete "${selectedTask?.title ?? "Task"}"`}
        message={`Are you sure you want to delete "${
          selectedTask?.title ?? "this task"
        }"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        loading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          if (isDeleting) return;

          setModal(null);
          setSelectedTask(null);
        }}
      />
    </>
  );
}
