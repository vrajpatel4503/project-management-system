import { Timestamp } from "firebase/firestore";

import { TaskPriority, TaskStatus } from "@/constants/task.constants";
import { Project } from "./project.types";
import { TechnicalPositionOptions } from "@/constants/employee.constants";
import { Employee } from "./employee.types";

// ==================================================
// Task Form
// Used for Create & Edit forms
// ==================================================

export interface TaskForm {
  title: string;
  description: string;

  projectId: string;
  projectName: string;

  assignedTo: string;
  assignedToName: string;

  assignedBy: string;
  assignedByName: string;

  technicalPosition: TechnicalPositionOptions | null;

  priority: TaskPriority;
  status: TaskStatus;

  startDate: string;
  dueDate: string;
}

export interface TaskHistory {
  action:
    | "created"
    | "updated"
    | "status_changed"
    | "priority_changed"
    | "assigned_changed"
    | "completed";

  field?: string;

  oldValue?: string;

  newValue?: string;

  changedBy: string;

  changedByName: string;

  changedAt: Timestamp;
}

// ==================================================
// Create Forms
// ==================================================

export type CreateTaskForm = TaskForm;

// ==================================================
// Update Forms
// ==================================================

export type UpdateTaskForm = TaskForm;

// ==================================================
// Task (Firestore Document)
// ==================================================

export interface Task extends TaskForm {
  id: string;

  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  completedAt?: Timestamp;

  history?: TaskHistory[];
}

// ==================================================
// Filters
// ==================================================

export type TaskPriorityFilter = "All" | TaskPriority;

export type TaskStatusFilter = "All" | TaskStatus;

// ==================================================
// Props
// ==================================================

export interface ProjectTaskListProps {
  projects: Project[];
}

export interface TaskDetailsProps {
  project: Project;
}

export interface TaskTableProps {
  tasks: Task[];
}

export interface TaskCardProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onView: (task: Task) => void;
}

export interface TaskTableProps {
  tasks: Task[];
  currentUser: Employee | null;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onView: (task: Task) => void;
  onStatusChange: (task: Task, status: TaskStatus) => void | Promise<void>;
  canDeleteTask: boolean;
  canManageTasks: boolean;
}

export interface AddNewTaskModalProps {
  open: boolean;
  onClose: () => void;
  project: Project;
}

export interface EditTaskModalProps {
  open: boolean;
  onClose: () => void;
  project: Project;
  task: Task | null;
}
